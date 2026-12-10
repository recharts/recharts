import{R as e}from"./iframe-ANRnBaYR.js";import{R as a}from"./zIndexSlice-ChdA3aSo.js";import{C as p}from"./ComposedChart-BhDjmFYx.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Db-uZhxA.js";import{X as f}from"./XAxis-CeD-tB99.js";import{Y as l}from"./YAxis-DR0J9MPu.js";import{L as d}from"./Line-CiEqzuAn.js";import{R as h}from"./ReferenceLine-DsywdIGs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BA9EaGCA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DXAOHN4q.js";import"./index-BEGqseJB.js";import"./index-dxytBu9A.js";import"./RechartsWrapper-Bc_dFFQY.js";import"./axisSelectors-Dg0s-4bx.js";import"./polarAxisSelectors-CdfCJQGz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C9c-wZ-h.js";import"./index-BXhBpTWg.js";import"./renderedTicksSlice-DwghwoUa.js";import"./index-8wH0eHaf.js";import"./fillDefinitions-RlEYvLAc.js";import"./CartesianChart-BO8PDuvi.js";import"./chartDataContext-B_lwsAvo.js";import"./CategoricalChart-NoOmZ4ec.js";import"./CartesianAxis-5At60L9g.js";import"./tags-1ets24TJ.js";import"./Layer-G4ZqHH_B.js";import"./Text-DokwjaV-.js";import"./ZIndexLayer-BuFVHUgU.js";import"./Label-CtkxQCuc.js";import"./types-BfKFHdU-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-YhLdjZTb.js";import"./Curve-Bbrqb1Gf.js";import"./step-9VfKXfnn.js";import"./path-BBMZd4YL.js";import"./useAnimationId-VTG1T1Wg.js";import"./dataEntryStyles-Bn9Vh9TW.js";import"./ActivePoints-DMEgcQmI.js";import"./Dot-3ufUc1co.js";import"./activeStyles-DmA3TvNk.js";import"./Symbols-C0_AD36Q.js";import"./symbol-DcHmrwTI.js";import"./ErrorBarContext-ECi1ZQ5H.js";import"./SetGraphicalItem-hLnk-UkY.js";import"./ActiveShapeUtils-CCy27k09.js";import"./useEffectiveDataKey-DaZDRnKh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
