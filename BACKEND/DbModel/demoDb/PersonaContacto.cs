using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace DbModel.demoDb;

[Table("persona_contacto")]
[Index("IdPersona", Name = "fk_persona_contacto_persona")]
[Index("IdContactoTipo", Name = "fk_persona_contacto_tipo")]
public partial class PersonaContacto
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_persona")]
    public int IdPersona { get; set; }

    [Column("id_contacto_tipo")]
    public int IdContactoTipo { get; set; }

    [Column("valor")]
    [StringLength(300)]
    public string? Valor { get; set; }

    [Column("user_create")]
    public int UserCreate { get; set; }

    [Column("user_update")]
    public int? UserUpdate { get; set; }

    [Column("date_created", TypeName = "timestamp")]
    public DateTime? DateCreated { get; set; }

    [Column("date_update", TypeName = "timestamp")]
    public DateTime? DateUpdate { get; set; }

    [ForeignKey("IdContactoTipo")]
    [InverseProperty("PersonaContacto")]
    public virtual ContactoTipo IdContactoTipoNavigation { get; set; } = null!;

    [ForeignKey("IdPersona")]
    [InverseProperty("PersonaContacto")]
    public virtual Persona IdPersonaNavigation { get; set; } = null!;
}
