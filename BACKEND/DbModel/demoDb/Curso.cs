using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace DbModel.demoDb;

[Table("curso")]
[Index("IdCarrera", Name = "fk_curso_carrera")]
public partial class Curso
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_carrera")]
    public int IdCarrera { get; set; }

    [Column("codigo")]
    [StringLength(20)]
    public string Codigo { get; set; } = null!;

    [Column("nombre")]
    [StringLength(200)]
    public string Nombre { get; set; } = null!;

    [Column("creditos")]
    public int Creditos { get; set; }

    [Column("user_create")]
    public int UserCreate { get; set; }

    [Column("user_update")]
    public int? UserUpdate { get; set; }

    [Column("date_created", TypeName = "timestamp")]
    public DateTime? DateCreated { get; set; }

    [Column("date_update", TypeName = "timestamp")]
    public DateTime? DateUpdate { get; set; }

    [ForeignKey("IdCarrera")]
    [InverseProperty("Curso")]
    public virtual Carrera IdCarreraNavigation { get; set; } = null!;
    
    [InverseProperty("IdCursoNavigation")]
    public virtual ICollection<Matricula> Matriculas { get; set; } = new List<Matricula>();
}
