import{R as e}from"./iframe-BEvvgW77.js";import{R as s}from"./zIndexSlice-C7DadGjn.js";import{C as p}from"./ComposedChart-CuvHFAPN.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-pCfT8EcL.js";import{X as d}from"./XAxis-HZzVxfoX.js";import{Y as l}from"./YAxis-CeTM1DzN.js";import{R as h}from"./ReferenceArea-D3t6lX8k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GJAS_6lV.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BClGuuwJ.js";import"./index-DO96BVV9.js";import"./index-BJpzC8Ql.js";import"./RechartsWrapper-DD1Un3lm.js";import"./axisSelectors-y3MwpLwA.js";import"./polarAxisSelectors-COoCAs89.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vwmZnifg.js";import"./index-CwhWBEZx.js";import"./index-5Yw0zaPq.js";import"./renderedTicksSlice-YvEDv1OQ.js";import"./index-CIVU0P08.js";import"./fillDefinitions-CUgJClzH.js";import"./CartesianChart-DzTcOtgV.js";import"./chartDataContext-DEyqtYhC.js";import"./CategoricalChart-CPSZi1o4.js";import"./CartesianAxis-CZ0nu7PW.js";import"./Layer-BMvuTKBf.js";import"./Text-BD-3gfAx.js";import"./ZIndexLayer-NLzQr2jY.js";import"./Label-CSayUAcR.js";import"./types-BJGsOevm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Rectangle--PdzIuyb.js";import"./useAnimationId-qKZc1l-V.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
