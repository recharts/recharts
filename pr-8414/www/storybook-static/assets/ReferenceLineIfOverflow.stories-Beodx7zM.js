import{R as e}from"./iframe-Dem6403D.js";import{R as a}from"./zIndexSlice-ChSa_LWU.js";import{C as p}from"./ComposedChart-DDQ4Fucp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CJEbZFav.js";import{X as f}from"./XAxis-BlKGur_l.js";import{Y as l}from"./YAxis-DyEIRAv6.js";import{L as d}from"./Line-DJlwp9Vi.js";import{R as h}from"./ReferenceLine-8TGAb31v.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-g7ahW8JC.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D9WW1nuK.js";import"./index-CI2v-OHi.js";import"./index-C8kYWl08.js";import"./RechartsWrapper-DWiBkmNT.js";import"./axisSelectors-BL9j1q_s.js";import"./polarAxisSelectors-BaYZz0Db.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WYb3Gpzc.js";import"./index-DOOqjhir.js";import"./index-oNHOIOQ3.js";import"./renderedTicksSlice-BZ-M56u2.js";import"./index-BGsw0Ftv.js";import"./fillDefinitions-DuiUWmO_.js";import"./CartesianChart-BmLE9-Ti.js";import"./chartDataContext-CrgErRNV.js";import"./CategoricalChart-94EyDXjC.js";import"./CartesianAxis-Cf-kMOxY.js";import"./Layer-dci7yhTV.js";import"./Text-Cj8MWPZB.js";import"./ZIndexLayer-BA0RwsFF.js";import"./Label-D96q3lPa.js";import"./types-DJvVr2ik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BGdqpji8.js";import"./Curve-BbMiM8gc.js";import"./step-Cqfnifg7.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CTs8iXaN.js";import"./dataEntryStyles-Bf_o_Lvy.js";import"./ActivePoints-ZD71mj8R.js";import"./Dot-CHGhG36m.js";import"./activeStyles-AdWc23uf.js";import"./useAnimationId-BDxQsmUM.js";import"./Symbols-Ctjo-RcK.js";import"./symbol-CGY4fIb_.js";import"./ErrorBarContext-Dmdcb1vr.js";import"./SetGraphicalItem--iEs8k3Q.js";import"./ActiveShapeUtils-DXEY5ZCy.js";import"./useEffectiveDataKey-DmcEubSk.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
