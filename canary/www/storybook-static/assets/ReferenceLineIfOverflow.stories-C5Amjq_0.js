import{R as e}from"./iframe-D98k6bIm.js";import{R as a}from"./zIndexSlice-D88k_rIP.js";import{C as p}from"./ComposedChart-D_RTLChE.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-L2Nt01MJ.js";import{X as f}from"./XAxis-x5KAO-BE.js";import{Y as l}from"./YAxis-6zxONdhh.js";import{L as d}from"./Line-CQeSmaby.js";import{R as h}from"./ReferenceLine-BKssOlBi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeyQWYKg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ChP1PsUz.js";import"./index-BOPKpUzC.js";import"./index-8BCc9mQ3.js";import"./RechartsWrapper-CwZ0zXPL.js";import"./axisSelectors-CKOg7qfA.js";import"./polarAxisSelectors-DOI2kirs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C29tJ-kj.js";import"./index-BXVkpcXk.js";import"./index-FA5AgYn5.js";import"./renderedTicksSlice-BoG3PKas.js";import"./index-BH1Uw4M-.js";import"./fillDefinitions-CS90pHRi.js";import"./CartesianChart-CJZcx2DI.js";import"./chartDataContext-1OuFdD5l.js";import"./CategoricalChart-BFExA8dO.js";import"./CartesianAxis-uQ8V_zKT.js";import"./Layer-BU0rLueH.js";import"./Text-CEVsrOjd.js";import"./ZIndexLayer-DjczkPUs.js";import"./Label-DQD6s4Wq.js";import"./types-8IZlIV_1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C5Lf-gmm.js";import"./Curve-BsskNnrd.js";import"./step-DeIqwp85.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CBHP-rPU.js";import"./useAnimationId-Byo8-iB0.js";import"./dataEntryStyles-D8vnsfLQ.js";import"./ActivePoints-CoGOYyg1.js";import"./Dot-CvZSbwRw.js";import"./activeStyles-Dxhmtmcl.js";import"./Symbols-BssnHdJg.js";import"./symbol-Br_G6ht8.js";import"./ErrorBarContext-CVuo4TR3.js";import"./SetGraphicalItem-Bac66TNr.js";import"./ActiveShapeUtils-BcoiizyT.js";import"./useEffectiveDataKey-zHy9MKh0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
