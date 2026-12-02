import{R as e}from"./iframe-BaYJx1MN.js";import{R as a}from"./zIndexSlice-C_8TXGGF.js";import{C as p}from"./ComposedChart-BAW4mTOb.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bxeg8Ubl.js";import{X as f}from"./XAxis-Cc-C8TEq.js";import{Y as l}from"./YAxis-C1N7zIs2.js";import{L as d}from"./Line-BH35wj7U.js";import{R as h}from"./ReferenceLine-BlcqMcYi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4h9DXR8m.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DSG5goBG.js";import"./index-BDXd3Fph.js";import"./index-BP5AlJBz.js";import"./RechartsWrapper-CIAYeDMC.js";import"./axisSelectors-DgZOqvvO.js";import"./polarAxisSelectors-Bg2SOjeJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3YKohUA.js";import"./index-6NR78tZR.js";import"./index-4nzt0tdo.js";import"./renderedTicksSlice-BYr-OZk1.js";import"./index-P_yhpUNR.js";import"./fillDefinitions-Ahp2Bd22.js";import"./CartesianChart-GMxhAJoC.js";import"./chartDataContext-DTIIYxs6.js";import"./CategoricalChart-DlQd5OFG.js";import"./CartesianAxis-CpFMre2R.js";import"./Layer-_O9Bp6nY.js";import"./Text-DqWSOCFS.js";import"./ZIndexLayer-B5ECna8q.js";import"./Label-iorzfIP_.js";import"./types-lsSlN2qx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DqkvAwbN.js";import"./Curve-FdqNosqW.js";import"./step-CvP1niW3.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CqMhKY1Q.js";import"./dataEntryStyles-DetW9Iov.js";import"./ActivePoints-E-gE5fKD.js";import"./Dot-BLYiP3I1.js";import"./activeStyles-Chc45t2_.js";import"./useAnimationId-CxgSBn0H.js";import"./Symbols-nBWjqsHZ.js";import"./symbol-BCafST5C.js";import"./ErrorBarContext-BoikVv-J.js";import"./SetGraphicalItem-DJvoUFS4.js";import"./ActiveShapeUtils-DhWrFlLr.js";import"./useEffectiveDataKey-cYwL_QdQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
