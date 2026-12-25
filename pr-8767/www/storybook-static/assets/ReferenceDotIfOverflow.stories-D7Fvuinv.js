import{R as e}from"./iframe-CG42zXph.js";import{R as m}from"./zIndexSlice-D3VpAw2w.js";import{C as s}from"./ComposedChart-DZz-AOGT.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C-tPqMS3.js";import{X as f}from"./XAxis-xsM7SUYv.js";import{Y as l}from"./YAxis-BzGg-Aqd.js";import{R as d}from"./ReferenceDot-BG3CFi8T.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDbxfic6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BA9KyYUv.js";import"./index-TV_fQNAi.js";import"./index-DyFkLGmD.js";import"./RechartsWrapper-IKaMXkSF.js";import"./axisSelectors-sMGZ42iZ.js";import"./polarAxisSelectors-wvOrxu0x.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bx3974Ev.js";import"./index-PrtuQCyE.js";import"./renderedTicksSlice-CBXinj1V.js";import"./index-C7se6jAF.js";import"./fillDefinitions-BZtx9mgN.js";import"./CartesianChart-GXh26QHF.js";import"./chartDataContext-DhmJGhzo.js";import"./CategoricalChart-Cpf25_iU.js";import"./CartesianAxis-CZ3J3hR9.js";import"./tags-1ets24TJ.js";import"./Layer-C8_o6RJq.js";import"./Text-CVOFOoEG.js";import"./ZIndexLayer-D4qvyO_u.js";import"./Label-CUniXOO8.js";import"./types-kJIvYfhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BlYY5sge.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
