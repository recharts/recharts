import{R as e}from"./iframe-DTjqbfyA.js";import{R as s}from"./zIndexSlice-DZ3R_LFj.js";import{C as p}from"./ComposedChart-CXy6LgTH.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-ByYST42g.js";import{X as d}from"./XAxis-BU1--wtX.js";import{Y as l}from"./YAxis-YvFBlW73.js";import{R as h}from"./ReferenceArea-CMvWnuRX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B0kn444V.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BH7Cg4qa.js";import"./index-LDx_8Z0R.js";import"./index-6jtCpV-g.js";import"./RechartsWrapper-3eP4JisM.js";import"./axisSelectors-Dk16JoTW.js";import"./polarAxisSelectors-CDlYddKv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BFECewlX.js";import"./index-s3Uo_vET.js";import"./renderedTicksSlice-BZcDGLcD.js";import"./index-cnCypJ2L.js";import"./fillDefinitions-CB0O3QAb.js";import"./CartesianChart-m4MM6kC5.js";import"./chartDataContext-CX0QsHdX.js";import"./CategoricalChart-Oi41I6IO.js";import"./CartesianAxis-h6iFNRUb.js";import"./tags-1ets24TJ.js";import"./Layer-BqqumU-m.js";import"./Text-C61NOu7J.js";import"./ZIndexLayer-BWiT4ygf.js";import"./Label-Co_kfbHj.js";import"./types-C8YB3Rw_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-DLgOogOC.js";import"./useAnimationId-RRJHIbsh.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
