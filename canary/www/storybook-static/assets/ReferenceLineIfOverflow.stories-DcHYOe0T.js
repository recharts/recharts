import{R as e}from"./iframe-nMiacrs8.js";import{R as a}from"./zIndexSlice-DmNif1nc.js";import{C as p}from"./ComposedChart-BUEH60D2.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Dzx7q-bh.js";import{X as f}from"./XAxis-CwvxB25c.js";import{Y as l}from"./YAxis-Dx_ICVhZ.js";import{L as d}from"./Line-DeDKeMno.js";import{R as h}from"./ReferenceLine-5-2WOXiA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DNqNggf1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D_visZsY.js";import"./index-KWFbczgo.js";import"./index-BbFbRb-9.js";import"./RechartsWrapper-DBxIDg8D.js";import"./axisSelectors-DF6nGvTu.js";import"./polarAxisSelectors-BCN89SJz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D5zv6BWw.js";import"./index-CNiDvWDF.js";import"./index-rlJj8uS8.js";import"./renderedTicksSlice-7dIkrhnY.js";import"./index-Bt8EkSCk.js";import"./fillDefinitions-ClGQXH1I.js";import"./CartesianChart-DKDCiAj8.js";import"./chartDataContext-BN-foa7Q.js";import"./CategoricalChart-By-hhAZN.js";import"./CartesianAxis-CJN_j_W5.js";import"./Layer-COUlLs1Q.js";import"./Text-qNj986oQ.js";import"./ZIndexLayer-Cb9mrKBm.js";import"./Label-CysQ4fLE.js";import"./types-ByY2ZBHu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BJMfbDHa.js";import"./Curve-MeQKKqa9.js";import"./step-Lhe8R-Uy.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BUdmiq1U.js";import"./dataEntryStyles-5N1G6fKS.js";import"./ActivePoints-CggwPFk5.js";import"./Dot-CGlp1HwF.js";import"./activeStyles-DE-oLPhi.js";import"./useAnimationId-D4fEngn0.js";import"./Symbols-CCT8z2H9.js";import"./symbol-CCArJhZR.js";import"./ErrorBarContext-DEZTjdse.js";import"./SetGraphicalItem-Da3mBp-n.js";import"./ActiveShapeUtils-iIiAWcXW.js";import"./useEffectiveDataKey-B_IjXCEy.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
