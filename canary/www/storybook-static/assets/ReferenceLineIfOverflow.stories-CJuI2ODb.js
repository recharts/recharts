import{R as e}from"./iframe-BcqZsjTO.js";import{R as a}from"./zIndexSlice-cfroTAuE.js";import{C as p}from"./ComposedChart-CovMNaZK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-ByvbVFPH.js";import{X as f}from"./XAxis-CfGiz9fC.js";import{Y as l}from"./YAxis-Dfaz2yO2.js";import{L as d}from"./Line-BnIjdAQ_.js";import{R as h}from"./ReferenceLine-0lcqKR9H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-IXJGFr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B7ZfOxFW.js";import"./index-CFKVC7gg.js";import"./index-BI5DIn_8.js";import"./RechartsWrapper-CkNHsYL7.js";import"./axisSelectors-C-lTngRB.js";import"./polarAxisSelectors-CE7B_XEZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5qpdJFK.js";import"./index-B8x3kL28.js";import"./index-CH8RyzoC.js";import"./renderedTicksSlice-DL_K6Uft.js";import"./index-JFXGPfFk.js";import"./fillDefinitions-suK_LkZt.js";import"./CartesianChart-5hrkxVEv.js";import"./chartDataContext-D2dV_-Oi.js";import"./CategoricalChart-D37XK35U.js";import"./CartesianAxis-Dx_CoslD.js";import"./Layer-BKsGy2av.js";import"./Text-BbhTjt4c.js";import"./ZIndexLayer-r_BkmvU_.js";import"./Label-DbcpUAKv.js";import"./types-CfXFSA-T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-eTm9YtI3.js";import"./Curve-C8N7DgOM.js";import"./step-BRXIPJjj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BW0rilc7.js";import"./useAnimationId-5bcN8E98.js";import"./dataEntryStyles-DOOr7Nl7.js";import"./ActivePoints-BDS898-D.js";import"./Dot-C4-mt3TJ.js";import"./activeStyles-C5sRR6Wp.js";import"./Symbols--l7g9Olq.js";import"./symbol-DLh4Xxdl.js";import"./ErrorBarContext-ru-3GiyE.js";import"./SetGraphicalItem-DjSitlxm.js";import"./ActiveShapeUtils-DCWezKZ0.js";import"./useEffectiveDataKey-C_0nSbll.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
