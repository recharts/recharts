import{R as e}from"./iframe-CdZ8CV-1.js";import{R as a}from"./zIndexSlice-CmU-HCBm.js";import{C as p}from"./ComposedChart-D6_4G1sV.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BI-ctQKi.js";import{X as f}from"./XAxis-CMAQFSQP.js";import{Y as l}from"./YAxis-DELNaYCY.js";import{L as d}from"./Line-BribrwLl.js";import{R as h}from"./ReferenceLine-OGG96MYp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckv2l1Q3.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BY-Tpmmx.js";import"./index-FJYY8UYc.js";import"./index-bcAh3pS8.js";import"./RechartsWrapper-aIYCwNIW.js";import"./axisSelectors-DTOzoqSU.js";import"./polarAxisSelectors-DgO8ktTG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DvoF5pG8.js";import"./index-DdwGlbUX.js";import"./index-Cu9M65AJ.js";import"./renderedTicksSlice-C6SUCZcL.js";import"./index-lHU2o6tX.js";import"./fillDefinitions-OJOasU9E.js";import"./CartesianChart-Bp2-8j-C.js";import"./chartDataContext-Yk6e8o3j.js";import"./CategoricalChart-DMwZcj__.js";import"./CartesianAxis-BseI0RSa.js";import"./Layer-DQqaVzQd.js";import"./Text-5l9rETpk.js";import"./ZIndexLayer-D7zg8SQR.js";import"./Label-DmODux2E.js";import"./types-DF7mwfYe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-D73o34m8.js";import"./Curve-BO7MhYVv.js";import"./step-DvUvfffo.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CyDcwoc3.js";import"./useAnimationId-DcLOdUvl.js";import"./dataEntryStyles-B0PEN8yC.js";import"./ActivePoints-BSRua6vz.js";import"./Dot-Cchmzqu5.js";import"./activeStyles-izdLFOTW.js";import"./Symbols-CkXvxekU.js";import"./symbol-Bts4F2in.js";import"./ErrorBarContext-Bw0V28-i.js";import"./SetGraphicalItem-B2fCsXus.js";import"./ActiveShapeUtils-8hNIQrT8.js";import"./useEffectiveDataKey-C5e5Tmid.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
