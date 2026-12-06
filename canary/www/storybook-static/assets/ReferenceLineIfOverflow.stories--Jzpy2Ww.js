import{R as e}from"./iframe-5CoN8A34.js";import{R as a}from"./zIndexSlice-rAdcHiXy.js";import{C as p}from"./ComposedChart-DfUHb-zz.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DU6x5Be_.js";import{X as f}from"./XAxis-BudfKtPl.js";import{Y as l}from"./YAxis-aead4dyC.js";import{L as d}from"./Line-CugrqRlK.js";import{R as h}from"./ReferenceLine-CGrcHXrT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C0y73tnd.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BtUOW4NH.js";import"./index-DukwBf-s.js";import"./index-DzN_XNZe.js";import"./RechartsWrapper-BAQvzEdd.js";import"./axisSelectors-BxI3sw4y.js";import"./polarAxisSelectors-Cb5PEeel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B1hs_Le1.js";import"./index-D-7DRTLf.js";import"./index-CgRZEucr.js";import"./renderedTicksSlice-CJ2qgymk.js";import"./index-BkoLQ9_P.js";import"./fillDefinitions-B2xdz4bg.js";import"./CartesianChart-DSmaJO_l.js";import"./chartDataContext-BcnBDOtI.js";import"./CategoricalChart-DLUXYpbz.js";import"./CartesianAxis-P5gm4UvD.js";import"./Layer--Lr1n-hx.js";import"./Text-BkC2FEgC.js";import"./ZIndexLayer-CVBH85w6.js";import"./Label-C-ePgcmA.js";import"./types-ZCxtx5ku.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-Dvb05fL4.js";import"./Curve-CVZykCVC.js";import"./step-fZ5h_7Ya.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D7Jg0NsN.js";import"./dataEntryStyles-BTNpqF_l.js";import"./ActivePoints-Dpfz-Yuk.js";import"./Dot-DctCJqCV.js";import"./activeStyles-DSZjOCM9.js";import"./useAnimationId-yxg56R3S.js";import"./Symbols-CMCRqiKn.js";import"./symbol-DGJQwelU.js";import"./ErrorBarContext-CViPpTu7.js";import"./SetGraphicalItem-BNrYI6Vu.js";import"./ActiveShapeUtils-DxUii0Qr.js";import"./useEffectiveDataKey-Dj_Fpi46.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
