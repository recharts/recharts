import{R as e}from"./iframe-DIl9x_0W.js";import{R as a}from"./zIndexSlice-B1EHXo1A.js";import{C as p}from"./ComposedChart-CINizHxm.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Z_Glqr33.js";import{X as f}from"./XAxis-BXKdTZan.js";import{Y as l}from"./YAxis-Db8itNIA.js";import{L as d}from"./Line-BVbx0ka7.js";import{R as h}from"./ReferenceLine-CKhtFWV-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B_faX1_J.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-v3OQ3olF.js";import"./index-B9j--xHa.js";import"./index-fGk-36LF.js";import"./RechartsWrapper-Bs0D6z40.js";import"./axisSelectors-BmrgqjG8.js";import"./polarAxisSelectors-8CjQevm7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BB83BF_-.js";import"./index-DlJi0wPg.js";import"./index-CbRen3FC.js";import"./renderedTicksSlice-CEJNwJ2Y.js";import"./index-BQkt_m0M.js";import"./fillDefinitions-v7uJFC5n.js";import"./CartesianChart-SKrFByJl.js";import"./chartDataContext-CL9LYuTC.js";import"./CategoricalChart-BLDVN-we.js";import"./CartesianAxis-RBkc6eFN.js";import"./Layer-BZ33bfBi.js";import"./Text-BcijOah4.js";import"./ZIndexLayer-D-xA7LfO.js";import"./Label-CWWEpB2N.js";import"./types-DJFgen4X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BUTuM1w1.js";import"./Curve-DJX8unIR.js";import"./step-B-rH1FOt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-MCLlCvvZ.js";import"./dataEntryStyles-CJIJVy3Y.js";import"./ActivePoints-DrREonG2.js";import"./Dot-Bw4_-0Hn.js";import"./activeStyles-CSbfSjaZ.js";import"./useAnimationId-BOcYJ0x2.js";import"./Symbols-BacbO6wc.js";import"./symbol-lOJsz7yE.js";import"./ErrorBarContext-CBoXJ_nN.js";import"./SetGraphicalItem-BTG-GoK8.js";import"./ActiveShapeUtils-BKWDJTXZ.js";import"./useEffectiveDataKey-slRFackc.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
