import{R as e}from"./iframe-CoXXScKc.js";import{R as a}from"./zIndexSlice-Cd71rQ2A.js";import{C as p}from"./ComposedChart-CH_9K9PW.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CPEGgVZu.js";import{X as f}from"./XAxis-CLkJDHB9.js";import{Y as l}from"./YAxis-C4TKE4J7.js";import{L as d}from"./Line-CgsTDF5h.js";import{R as h}from"./ReferenceLine-CWTUus2t.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-mMlTeIs7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BjNPb5fh.js";import"./index-Dzpv6kHT.js";import"./index-JsvlmvwK.js";import"./RechartsWrapper-CIBBtM6I.js";import"./axisSelectors-JgWzIfOm.js";import"./polarAxisSelectors-Dr0YPOVb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNH_Arg_.js";import"./index-BbsSzQf1.js";import"./renderedTicksSlice-oS_nNS2u.js";import"./index-hX3Sxj26.js";import"./fillDefinitions-D8leVp0s.js";import"./CartesianChart-B0YOR4N4.js";import"./chartDataContext-m1fYpPf4.js";import"./CategoricalChart-VaNJx4HI.js";import"./CartesianAxis-BFrzwQHZ.js";import"./tags-1ets24TJ.js";import"./Layer-BXlcqCGy.js";import"./Text-DMeQECjC.js";import"./ZIndexLayer-Cz0ImfHo.js";import"./Label-DuTJgyU1.js";import"./types-b4EMdgGg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-hRu4vViC.js";import"./step-BDuMS7oY.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DDcXu4E_.js";import"./dataEntryStyles-C8MRTf1u.js";import"./ActivePoints-CfUr147y.js";import"./Dot-Bqqs89Bf.js";import"./Symbols-DajlezTa.js";import"./symbol-cSt-55sZ.js";import"./activeStyles-C__rs36w.js";import"./ErrorBarContext-DnIqINNa.js";import"./SetGraphicalItem-DDXzO4PZ.js";import"./useIsDotOffScreen-DzxCZmE6.js";import"./ActiveShapeUtils-By8yW9od.js";import"./useEffectiveDataKey-gc0Q2CfW.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ye as __namedExportsOrder,ve as default};
