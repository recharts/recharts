import{R as e}from"./iframe-BX2ZD4mp.js";import{R as a}from"./zIndexSlice-BN_gi9xu.js";import{C as p}from"./ComposedChart-LV9K_67P.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Ck5WP0yk.js";import{X as f}from"./XAxis-AmWBgLB1.js";import{Y as l}from"./YAxis-BU9PATHF.js";import{L as d}from"./Line-CvZOIeym.js";import{R as h}from"./ReferenceLine-BfAwZH8R.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckl2gF3b.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C9HE3hkZ.js";import"./index-C47SkiGv.js";import"./index-hYho0v__.js";import"./RechartsWrapper-CMQCIS6y.js";import"./axisSelectors-CsQZrfvO.js";import"./polarAxisSelectors-B5kAouOf.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D-s8eyQz.js";import"./index-IPKqMXHS.js";import"./index-BMcMwIld.js";import"./renderedTicksSlice-DBQCfy28.js";import"./index-OagmzZf1.js";import"./fillDefinitions-ohKfjuOk.js";import"./CartesianChart-DveLmlw2.js";import"./chartDataContext-hFWYaYXT.js";import"./CategoricalChart-Bpvhs88v.js";import"./CartesianAxis-Cc1rPqN_.js";import"./Layer-DxbfBdLE.js";import"./Text-CkBQQ9Kt.js";import"./ZIndexLayer-bYmQLB8R.js";import"./Label-BWPuvbdi.js";import"./types-l7yq1VH0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CmNqd63L.js";import"./Curve-DH8ZhUR-.js";import"./step-Dmrw4-MQ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DwbjZ91O.js";import"./dataEntryStyles-DN-Vy3P0.js";import"./ActivePoints-ByUxeMjM.js";import"./Dot-D_rfGgo4.js";import"./activeStyles-DC-ctnWv.js";import"./useAnimationId-DO_e1tEN.js";import"./Symbols-DDMwFGVT.js";import"./symbol-CVo0cdSP.js";import"./ErrorBarContext-z39xy89E.js";import"./SetGraphicalItem-7po3ahPB.js";import"./ActiveShapeUtils-j8mKaFGe.js";import"./useEffectiveDataKey-c90hFtLc.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
