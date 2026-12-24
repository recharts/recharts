import{R as e}from"./iframe-WHuGg4QS.js";import{R as a}from"./zIndexSlice-D_tiV5-q.js";import{C as p}from"./ComposedChart-Bmzj4sDX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DtxO3GdD.js";import{X as f}from"./XAxis-BP9aWlR5.js";import{Y as l}from"./YAxis-5fPQZa04.js";import{L as d}from"./Line-CjmyGR72.js";import{R as h}from"./ReferenceLine-B4JLM84_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_XtR5Fr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BlbjF4vA.js";import"./index-DIgoQJns.js";import"./index-C_-PsupT.js";import"./RechartsWrapper-66mheBVT.js";import"./axisSelectors-DR0ruiCM.js";import"./polarAxisSelectors-CsReARWv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DchZkuYb.js";import"./index-tCeSwZ6b.js";import"./renderedTicksSlice-B3f4i-om.js";import"./index-Biqn7XbZ.js";import"./fillDefinitions-NNrE-bMk.js";import"./CartesianChart-DQ9Vbg-y.js";import"./chartDataContext-D9Re66ut.js";import"./CategoricalChart-C8vhlpJ5.js";import"./CartesianAxis-DSG24zdT.js";import"./tags-1ets24TJ.js";import"./Layer-wrJxqWuL.js";import"./Text-CSLmthBY.js";import"./ZIndexLayer-aR06lx_A.js";import"./Label-5zU7Azc_.js";import"./types-Dbzjnqxx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-DkzDFgzh.js";import"./dataEntryStyles-Y8LDjCDH.js";import"./Curve-BXxi5ige.js";import"./step-C0eLNTWA.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CLVDFogi.js";import"./ActivePoints-CpqEpX4d.js";import"./Dot-DASRVJFR.js";import"./Symbols-Cu2xwjUW.js";import"./symbol-B8H-kT6z.js";import"./activeStyles-Ch2bUICg.js";import"./ErrorBarContext-Ba8M9mAz.js";import"./SetGraphicalItem-FS42cE3p.js";import"./ActiveShapeUtils-DVaixMwW.js";import"./useEffectiveDataKey-JsGbYMSw.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
