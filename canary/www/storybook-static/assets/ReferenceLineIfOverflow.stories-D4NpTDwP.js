import{R as e}from"./iframe-BvLUXgKZ.js";import{R as a}from"./zIndexSlice-CqlmacNm.js";import{C as p}from"./ComposedChart-D-gz6kVM.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-S198N7D4.js";import{X as f}from"./XAxis-D3SE_fx9.js";import{Y as l}from"./YAxis-wmgJVbzZ.js";import{L as d}from"./Line-DrH3yZvD.js";import{R as h}from"./ReferenceLine-CAuwtzgo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-no6nVUZA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bafknuc0.js";import"./index-Ch75ml2R.js";import"./index-Dp5_V057.js";import"./RechartsWrapper-DNDwea1v.js";import"./axisSelectors-DpfXO36q.js";import"./viewport-DdMX9sNQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0w28Ldah.js";import"./index-DS8M_OC2.js";import"./renderedTicksSlice-Cx0aVDXr.js";import"./index-CHTibdx5.js";import"./fillDefinitions-CjX3-cc0.js";import"./CartesianChart-Dqq-xfqH.js";import"./chartDataContext-b1jcT_QD.js";import"./CategoricalChart-yaOHLe8E.js";import"./getTicks-BU1Fo3lx.js";import"./Text-D3ty6elK.js";import"./ZIndexLayer-CcgcfUah.js";import"./CartesianAxis-Dmdbnas0.js";import"./tags-1ets24TJ.js";import"./Layer-JIyfL-BB.js";import"./Label-D1jbloXc.js";import"./types-BXVpiWZ_.js";import"./zoomAnimationRegistry-BT91Wzqi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DJ7Tb-U3.js";import"./step-CAEB3793.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CDKGFLbS.js";import"./dataEntryStyles-D-AKvGw4.js";import"./ActivePoints-BNLlulZq.js";import"./Dot-CtD0RX8V.js";import"./Symbols-Dbd8mLMO.js";import"./symbol-Bdrsxll3.js";import"./activeStyles-CQzlekkc.js";import"./ErrorBarContext-CG0WuBoW.js";import"./SetGraphicalItem-bjnkb8xr.js";import"./useIsDotOffScreen-CexT-jLg.js";import"./ActiveShapeUtils-CuddOF3Q.js";import"./useEffectiveDataKey-D7IhkBQB.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
