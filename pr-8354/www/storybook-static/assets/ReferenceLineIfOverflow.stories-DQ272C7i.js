import{R as e}from"./iframe-DoROXIXx.js";import{R as a}from"./zIndexSlice-BP_gxJOx.js";import{C as p}from"./ComposedChart-Bq7kMOS5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BH08lrrr.js";import{X as f}from"./XAxis-CdVdpEdL.js";import{Y as l}from"./YAxis-q-kZjCBf.js";import{L as d}from"./Line-D7R0-x_E.js";import{R as h}from"./ReferenceLine-hUZULtaV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGcba4qr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DHNvJERx.js";import"./index-BTNO8gk8.js";import"./index-Bu4WBGRu.js";import"./RechartsWrapper-BwwzyfEx.js";import"./axisSelectors-DkbeLPdZ.js";import"./polarAxisSelectors-C4FUVKK1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DKJpozv3.js";import"./index-VIt6nInu.js";import"./index-Ce121vtb.js";import"./renderedTicksSlice-BKcA_P6p.js";import"./index-CSfjm2De.js";import"./fillDefinitions-CrVPA36G.js";import"./CartesianChart-UAgkO2vp.js";import"./chartDataContext-BW8Oc8wP.js";import"./CategoricalChart-CgT39luD.js";import"./CartesianAxis-CnYRF-J6.js";import"./Layer-BVyU9cb_.js";import"./Text-BIpRCIm5.js";import"./ZIndexLayer-DgTk67hs.js";import"./Label-CldlRwo7.js";import"./types-CDhf5U7l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-3xDmy8Wt.js";import"./Curve-BmPPgmZp.js";import"./step-C8eXdG5O.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-9w3HkX6f.js";import"./ActivePoints-JTT_Za08.js";import"./Dot-DsSTHLGr.js";import"./activeStyles-CaTZrFFz.js";import"./useAnimationId-Bp_z6wRU.js";import"./Symbols-dUUZnnJk.js";import"./symbol-I064bRNq.js";import"./ErrorBarContext-BHckWg0Y.js";import"./SetGraphicalItem-tyRUubND.js";import"./ActiveShapeUtils-CyGQ2dGK.js";import"./useEffectiveDataKey-DkDMWThU.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
