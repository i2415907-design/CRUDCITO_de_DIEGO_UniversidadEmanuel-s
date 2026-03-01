using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace DbModel.demoDb;

[Table("matricula")]
[Index("IdEstudiante", Name = "fk_matricula_estudiante")]
[Index("IdCurso", Name = "fk_matricula_curso")]
public partial class Matricula
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_estudiante")]
    public int IdEstudiante { get; set; }

    [Column("id_curso")]
    public int IdCurso { get; set; }

    [Column("nota")]
    public decimal? Nota { get; set; }

    [Column("user_create")]
    public int UserCreate { get; set; }

    [Column("user_update")]
    public int? UserUpdate { get; set; }

    [Column("date_created", TypeName = "timestamp")]
    public DateTime? DateCreated { get; set; }

    [Column("date_update", TypeName = "timestamp")]
    public DateTime? DateUpdate { get; set; }

    [ForeignKey("IdCurso")]
    [InverseProperty("Matriculas")]
    public virtual Curso IdCursoNavigation { get; set; } = null!;

    [ForeignKey("IdEstudiante")]
    [InverseProperty("Matriculas")]
    public virtual Estudiante IdEstudianteNavigation { get; set; } = null!;
}
