import{R as e}from"./iframe-fUPHPeot.js";import{R as s}from"./zIndexSlice-Bi1HWF2m.js";import{C as p}from"./ComposedChart-CA6tW70h.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-D4wRRQnZ.js";import{X as d}from"./XAxis-CgCwmujR.js";import{Y as l}from"./YAxis-BdeXQybb.js";import{R as h}from"./ReferenceArea-KoWXue3L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sPBhyWt9.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DO9tceGH.js";import"./index-DRitE_qt.js";import"./index-Bd9nS5bv.js";import"./RechartsWrapper-BUHp55FP.js";import"./axisSelectors-DbPpkJr0.js";import"./polarAxisSelectors-pEEiDLVH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Co9qAk6R.js";import"./index-CL5v_iE4.js";import"./index-DDBKdoaN.js";import"./renderedTicksSlice-oBBOTOqu.js";import"./index-BjlkrRZL.js";import"./fillDefinitions-BsA1pEt5.js";import"./CartesianChart-BMowLeJM.js";import"./chartDataContext-CPYW2B-s.js";import"./CategoricalChart-DogSfifR.js";import"./CartesianAxis-rA4WEJyA.js";import"./Layer-Beynr2jS.js";import"./Text-k2K_vs-Y.js";import"./ZIndexLayer-CYHksv_a.js";import"./Label-Z99l7L3p.js";import"./types-D3e4qLVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Rectangle-Bx6P20ED.js";import"./useAnimationId-DM0bX0eL.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
