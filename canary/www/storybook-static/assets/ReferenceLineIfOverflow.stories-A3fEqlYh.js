import{R as e}from"./iframe-CtKDf9gk.js";import{R as a}from"./zIndexSlice-Dc910ahe.js";import{C as p}from"./ComposedChart-C2FPNekg.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-XnrRweAD.js";import{X as f}from"./XAxis-DGBgS73Z.js";import{Y as l}from"./YAxis-w4bVpzG-.js";import{L as d}from"./Line-CRCIOZ9c.js";import{R as h}from"./ReferenceLine-bUZj97Iv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bxi_Erl9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BwCOsLkU.js";import"./index-C1QX9NCG.js";import"./index-Cw_nk4pS.js";import"./RechartsWrapper-DHFI_VpD.js";import"./axisSelectors-r6whePwW.js";import"./polarAxisSelectors-DtdUqSXJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dg-WEc2u.js";import"./index-DvAZ-0xk.js";import"./renderedTicksSlice-AUUKkw4k.js";import"./index-CPlbUzZW.js";import"./fillDefinitions-XtS08d0f.js";import"./CartesianChart-B-rI_RQh.js";import"./chartDataContext-BlWMGBQe.js";import"./CategoricalChart-Br1XjfS4.js";import"./CartesianAxis-Csgn11wr.js";import"./tags-1ets24TJ.js";import"./Layer-CC40YXS2.js";import"./Text-CmZn3p4y.js";import"./ZIndexLayer-DeL8uJDd.js";import"./Label-DNlEYC3d.js";import"./types-BOFysFyM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-_h9D1-JW.js";import"./step-BVOZg_97.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-B2Zc8Co8.js";import"./useAnimationId-aUZ3vA87.js";import"./dataEntryStyles-COd-jwJM.js";import"./ActivePoints-BBbgFMMY.js";import"./Dot-DUvk4AsF.js";import"./Symbols-CydEQ2wF.js";import"./symbol-exh0EjHV.js";import"./activeStyles-p66YbNbd.js";import"./ErrorBarContext-533rci1Z.js";import"./SetGraphicalItem-fwPUAd15.js";import"./useIsDotOffScreen-V6mJKqRq.js";import"./ActiveShapeUtils-CsLqfc8w.js";import"./useEffectiveDataKey-Crdl2isZ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,xe as __namedExportsOrder,ye as default};
