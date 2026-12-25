import{R as e}from"./iframe-CoXXScKc.js";import{R as s}from"./zIndexSlice-Cd71rQ2A.js";import{C as p}from"./ComposedChart-CH_9K9PW.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CPEGgVZu.js";import{X as d}from"./XAxis-CLkJDHB9.js";import{Y as l}from"./YAxis-C4TKE4J7.js";import{R as h}from"./ReferenceArea-5X7PX5iA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-mMlTeIs7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BjNPb5fh.js";import"./index-Dzpv6kHT.js";import"./index-JsvlmvwK.js";import"./RechartsWrapper-CIBBtM6I.js";import"./axisSelectors-JgWzIfOm.js";import"./polarAxisSelectors-Dr0YPOVb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNH_Arg_.js";import"./index-BbsSzQf1.js";import"./renderedTicksSlice-oS_nNS2u.js";import"./index-hX3Sxj26.js";import"./fillDefinitions-D8leVp0s.js";import"./CartesianChart-B0YOR4N4.js";import"./chartDataContext-m1fYpPf4.js";import"./CategoricalChart-VaNJx4HI.js";import"./CartesianAxis-BFrzwQHZ.js";import"./tags-1ets24TJ.js";import"./Layer-BXlcqCGy.js";import"./Text-DMeQECjC.js";import"./ZIndexLayer-Cz0ImfHo.js";import"./Label-DuTJgyU1.js";import"./types-b4EMdgGg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-C6vJFr_F.js";import"./useAnimationId-DDcXu4E_.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
