import{R as e}from"./iframe-DF1Q3x1o.js";import{R as a}from"./zIndexSlice-oiyVUOqB.js";import{C as p}from"./ComposedChart-wkRvUEpp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BmzlinnS.js";import{X as f}from"./XAxis-CvupyN7D.js";import{Y as l}from"./YAxis-DzvfisEN.js";import{L as d}from"./Line-eUTi_iWF.js";import{R as h}from"./ReferenceLine-56A-L1HD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./RechartsWrapper-CjlYmymF.js";import"./axisSelectors-BU7H0wBM.js";import"./viewport-BgcJCGYP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./getTicks-Ckga1Uux.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./CartesianAxis-Bl6Ermxa.js";import"./tags-1ets24TJ.js";import"./Layer-C4Z2nVZV.js";import"./Label-DxcElzn6.js";import"./types-6GWKGlZC.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DaNfDEha.js";import"./step-DgmXuU0c.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bjj330Zu.js";import"./dataEntryStyles-DQXv0YSL.js";import"./ActivePoints-KBh4XfmM.js";import"./Dot-DSLiZRAs.js";import"./Symbols-CktCFtrr.js";import"./symbol-Cx-i_9Mk.js";import"./activeStyles-DLqIXYEE.js";import"./ErrorBarContext-BDYUl74x.js";import"./SetGraphicalItem-_xBhUG73.js";import"./useIsDotOffScreen-9007JDra.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./useEffectiveDataKey-CCbA0fo_.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
