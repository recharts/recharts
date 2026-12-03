import{R as e}from"./iframe-D86DSFa0.js";import{R as a}from"./zIndexSlice-Bi_5Q9V4.js";import{C as p}from"./ComposedChart-Ut9SJpHj.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BmqcB35W.js";import{X as f}from"./XAxis-9kwfybrU.js";import{Y as l}from"./YAxis-Ba73BEnW.js";import{L as d}from"./Line--dhfCJyy.js";import{R as h}from"./ReferenceLine-5VClN3nN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeazGsh6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSOC9e6R.js";import"./index-Cvkfmaj_.js";import"./index-DIWn_zOG.js";import"./RechartsWrapper-Cym01yBA.js";import"./axisSelectors-p2xcA1Ga.js";import"./polarAxisSelectors-B0TdnTKd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqXZpYe_.js";import"./index-BU_JA29Z.js";import"./index-8xcJURoH.js";import"./renderedTicksSlice-BMXnVD3x.js";import"./index-DygdOtDc.js";import"./fillDefinitions-Cv9mLmmd.js";import"./CartesianChart-BONtJ_9u.js";import"./chartDataContext-McfY2F44.js";import"./CategoricalChart-CdRw7ryJ.js";import"./CartesianAxis-DQFRjeme.js";import"./Layer-1kaqjogI.js";import"./Text--hbsldAf.js";import"./ZIndexLayer-uV1gIwWi.js";import"./Label-BSAxfA9Z.js";import"./types-Cvqn9sqO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-ae-ryD4B.js";import"./Curve-CWm0ti_N.js";import"./step-DveGloxS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BJs0MSyl.js";import"./dataEntryStyles-5fsHpaam.js";import"./ActivePoints-JBp0raei.js";import"./Dot-CZLkqmxg.js";import"./activeStyles-DkktW1N4.js";import"./useAnimationId-D8bnUZjX.js";import"./Symbols-DhdlMx6q.js";import"./symbol-DdHtaZ-6.js";import"./ErrorBarContext-BhaxZaW1.js";import"./SetGraphicalItem-BV4-mU7R.js";import"./ActiveShapeUtils-CbGGPxJ2.js";import"./useEffectiveDataKey-B1NcpVMt.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
