import{R as e}from"./iframe-DZINKfPY.js";import{R as a}from"./zIndexSlice-CFaVavg0.js";import{C as p}from"./ComposedChart-BdIEGLkQ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-XnwMG5sb.js";import{X as f}from"./XAxis-CqQUz6SE.js";import{Y as l}from"./YAxis-Bgb9ij7T.js";import{L as d}from"./Line-q5G_hgl5.js";import{R as h}from"./ReferenceLine-BNi6XtCy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-x2m14igr.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-s_TalxOt.js";import"./index-Qs4YxE0o.js";import"./index-Df4IvVd9.js";import"./RechartsWrapper-BUR_mbAO.js";import"./axisSelectors-BH6mfSLi.js";import"./polarAxisSelectors-BnZAt-6F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D0TIAMDo.js";import"./index-fvwtUHQH.js";import"./renderedTicksSlice-kaiLoZE8.js";import"./index-CHouF2X6.js";import"./fillDefinitions-BVZWrUf4.js";import"./CartesianChart-CIwHkm9F.js";import"./chartDataContext-DRlG8uud.js";import"./CategoricalChart-BDXGPVLM.js";import"./CartesianAxis-D-kaDzjn.js";import"./Layer-CfD2Veag.js";import"./Text-D5gzQGih.js";import"./ZIndexLayer-BiHjJTQe.js";import"./Label-BeKYLepr.js";import"./types-D1Qu4GYC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-X59xC1xQ.js";import"./Curve-C4eU2pjP.js";import"./step-DJZztBOO.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D_1YHVO0.js";import"./useAnimationId-CoFmrZej.js";import"./dataEntryStyles-sPy5urH7.js";import"./ActivePoints-C3wInPU8.js";import"./Dot-I8h6-HFA.js";import"./activeStyles-5_EzUruF.js";import"./Symbols-B2FvqL9D.js";import"./symbol-fpNLalrN.js";import"./ErrorBarContext-eUAS_jS5.js";import"./SetGraphicalItem-DbD8APbb.js";import"./ActiveShapeUtils-Bb8xpV0p.js";import"./useEffectiveDataKey-CsRoPRzI.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
