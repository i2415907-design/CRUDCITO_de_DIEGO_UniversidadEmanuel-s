using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace DbModel.demoDb;

[Table("estudiante")]
[Index("IdPersona", Name = "fk_estudiante_persona")]
[Index("IdCarrera", Name = "fk_estudiante_carrera")]
public partial class Estudiante
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_persona")]
    public int IdPersona { get; set; }

    [Column("id_carrera")]
    public int IdCarrera { get; set; }

    [Column("matricula")]
    [StringLength(50)]
    public string? Matricula { get; set; }

    [Column("user_create")]
    public int UserCreate { get; set; }

    [Column("user_update")]
    public int? UserUpdate { get; set; }

    [Column("date_created", TypeName = "timestamp")]
    public DateTime? DateCreated { get; set; }

    [Column("date_update", TypeName = "timestamp")]
    public DateTime? DateUpdate { get; set; }

    [ForeignKey("IdCarrera")]
    [InverseProperty("Estudiante")]
    public virtual Carrera IdCarreraNavigation { get; set; } = null!;

    [ForeignKey("IdPersona")]
    [InverseProperty("Estudiante")]
    public virtual Persona IdPersonaNavigation { get; set; } = null!;

    [InverseProperty("IdEstudianteNavigation")]
    public virtual ICollection<Matricula> Matriculas { get; set; } = new List<Matricula>();
}
