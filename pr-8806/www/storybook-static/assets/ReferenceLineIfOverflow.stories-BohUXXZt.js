import{R as e}from"./iframe-B2HJRddD.js";import{R as a}from"./zIndexSlice-BaUi1N5-.js";import{C as p}from"./ComposedChart-CP7XWQ6j.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Cj2hejxr.js";import{X as f}from"./XAxis-Cf11qEV7.js";import{Y as l}from"./YAxis-DoVP4P03.js";import{L as d}from"./Line-Cdd627uB.js";import{R as h}from"./ReferenceLine-Du9x7bYi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BS3ZAdix.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7x_AV8W.js";import"./index-CseYzCRu.js";import"./index-D-m82wu1.js";import"./RechartsWrapper-CVNXst8d.js";import"./axisSelectors-CYfWtbxo.js";import"./viewport-BR2qIgvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DFYGoxIb.js";import"./index-BVy85YJh.js";import"./renderedTicksSlice-BF-iAQRM.js";import"./index-BnPLln7N.js";import"./fillDefinitions-BObgRjHo.js";import"./CartesianChart-BsiGU-Nt.js";import"./chartDataContext-BjuNNiYj.js";import"./CategoricalChart-BG80yA2q.js";import"./getTicks-B3Uyjiqj.js";import"./Text-C-LL-jo3.js";import"./ZIndexLayer-CS0glqdE.js";import"./CartesianAxis-BTDKKWJR.js";import"./tags-1ets24TJ.js";import"./Layer-CuyqkztB.js";import"./Label-CWY2AxTa.js";import"./types-BBa64_5b.js";import"./zoomAnimationRegistry-B6uDAL3A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CV3cOgPE.js";import"./step-DnrBZ0Gg.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BXhMw-h2.js";import"./dataEntryStyles-Bq4YsdUc.js";import"./ActivePoints-DZesdbuF.js";import"./Dot-BBjDSE2c.js";import"./Symbols-BQZ7jrZF.js";import"./symbol-C7q6345V.js";import"./activeStyles-CQ6_CYjI.js";import"./ErrorBarContext-Bn7QRHyp.js";import"./SetGraphicalItem-BF6VcePp.js";import"./useIsDotOffScreen-D8ZvS_Uk.js";import"./ActiveShapeUtils-CtXZC9FN.js";import"./useEffectiveDataKey-B7PWYqvQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
