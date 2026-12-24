import{R as e}from"./iframe-DHUvEfiU.js";import{R as s}from"./zIndexSlice-CRUSiPpQ.js";import{C as p}from"./ComposedChart-D-gtvT6U.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CkGn_rOz.js";import{X as d}from"./XAxis-Dy7zlOTp.js";import{Y as l}from"./YAxis-6oz9ZbYn.js";import{R as h}from"./ReferenceArea-DUVory5y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C8OkRzg2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BdAfaXNj.js";import"./index-DwqXiqkl.js";import"./index-C5rVnuy5.js";import"./RechartsWrapper-BMun2ap1.js";import"./axisSelectors-mr3hyeaa.js";import"./polarAxisSelectors-rMhi08kN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-z7jBZ-TX.js";import"./index-ByDW-Cwa.js";import"./renderedTicksSlice-CcH1j9ic.js";import"./index-Drzpzfib.js";import"./fillDefinitions-TrKvkIUK.js";import"./CartesianChart-CxrSXvz5.js";import"./chartDataContext-DP7Kv9zN.js";import"./CategoricalChart-DY0iXUSJ.js";import"./CartesianAxis-BXFWNciL.js";import"./tags-1ets24TJ.js";import"./Layer-te4AewE4.js";import"./Text-DbbZHWIu.js";import"./ZIndexLayer-BDJe76H1.js";import"./Label-xwopqwyP.js";import"./types-BWok7-0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-9e86epNn.js";import"./useAnimationId-658BqWD4.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
