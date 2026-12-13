import{R as e}from"./iframe-Cb7Mkq8W.js";import{R as a}from"./zIndexSlice-CSdoaVBT.js";import{C as p}from"./ComposedChart-DYXUiVRz.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-GMyALmDG.js";import{X as f}from"./XAxis-CV7Ry7OF.js";import{Y as l}from"./YAxis-DHDfeuvu.js";import{L as d}from"./Line-DdnJ2sG9.js";import{R as h}from"./ReferenceLine-CyG-STKO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQUJPKbh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RzOBsbd6.js";import"./index-4ebFy11q.js";import"./index-Df8Cga2D.js";import"./RechartsWrapper-BNJd9SbC.js";import"./axisSelectors-Ca3xpnbC.js";import"./polarAxisSelectors-Dj3lkON6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dl2r2U76.js";import"./index-CzXc9h0Q.js";import"./renderedTicksSlice-f4t3V7lb.js";import"./index-CqVTJMMM.js";import"./fillDefinitions-0_wYJQ-t.js";import"./CartesianChart-Dyz63vFW.js";import"./chartDataContext-BpP08VEj.js";import"./CategoricalChart-MzBhXYoN.js";import"./CartesianAxis-BXae1ZIK.js";import"./tags-1ets24TJ.js";import"./Layer-DYmH3SPx.js";import"./Text-BmZlxIld.js";import"./ZIndexLayer-BngsCIi7.js";import"./Label-CfSAUQrN.js";import"./types-BI3mHa-Q.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DwOJxR9r.js";import"./Curve-DD9n-VC_.js";import"./step-Vzv9zZsc.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BYlZf0Xd.js";import"./dataEntryStyles-2SxaZEI8.js";import"./ActivePoints-DruKoVrz.js";import"./Dot-D_TaEbXM.js";import"./activeStyles-m3BkcTfe.js";import"./Symbols-q9xsgStS.js";import"./symbol-d2D90S5G.js";import"./ErrorBarContext-BgRI_nYC.js";import"./SetGraphicalItem-DbB9wu3p.js";import"./ActiveShapeUtils-CIXaYPh1.js";import"./useEffectiveDataKey-BeRiDmfQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
