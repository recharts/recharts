import{R as e}from"./iframe-CekOcZP8.js";import{R as a}from"./zIndexSlice-D9D_2f1H.js";import{C as p}from"./ComposedChart-CaObx2jT.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D3wWnsjQ.js";import{X as f}from"./XAxis-C5CS1NuP.js";import{Y as l}from"./YAxis-BxAyR-QU.js";import{L as d}from"./Line-eiI3qi71.js";import{R as h}from"./ReferenceLine-Bwrl-Kwq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWrW-IRs.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAzy1m0j.js";import"./index-BnJu_FZR.js";import"./index-DRL4FF5f.js";import"./RechartsWrapper-CYo7cc0c.js";import"./axisSelectors-Dpes7NFA.js";import"./polarAxisSelectors-CsWqGWux.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-N350MAYW.js";import"./index-C_J9lpAY.js";import"./index-DFBTtEvb.js";import"./renderedTicksSlice-CQQ6Sl1d.js";import"./index-BZ524oJn.js";import"./fillDefinitions-BCoQODNk.js";import"./CartesianChart-DC_hr9Ab.js";import"./chartDataContext--dr-CedO.js";import"./CategoricalChart-CdtHMHjF.js";import"./CartesianAxis-CFMn2lZW.js";import"./Layer-PDtSLnFK.js";import"./Text-BOHXrhQr.js";import"./ZIndexLayer-CgM6rRUd.js";import"./Label-BmTAxpyZ.js";import"./types-X6qrT8wD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-COGSt_lK.js";import"./Curve-fVB44drC.js";import"./step-CBsbh9FK.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DqW4y9oC.js";import"./ActivePoints-DE_TnaIL.js";import"./Dot-CQPzaVIj.js";import"./activeStyles-ByLiOl-h.js";import"./useAnimationId-D18zbABa.js";import"./Symbols-CZKmLKBW.js";import"./symbol-Hd65rckC.js";import"./ErrorBarContext-F4EKKA2E.js";import"./SetGraphicalItem-BYVfRKVy.js";import"./ActiveShapeUtils-DWo3C2PV.js";import"./useEffectiveDataKey-8c3N2H-e.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
