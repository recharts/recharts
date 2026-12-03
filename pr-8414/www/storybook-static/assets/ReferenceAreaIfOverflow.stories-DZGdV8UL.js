import{R as e}from"./iframe-Dem6403D.js";import{R as s}from"./zIndexSlice-ChSa_LWU.js";import{C as p}from"./ComposedChart-DDQ4Fucp.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CJEbZFav.js";import{X as d}from"./XAxis-BlKGur_l.js";import{Y as l}from"./YAxis-DyEIRAv6.js";import{R as h}from"./ReferenceArea-IeSj8vWa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-g7ahW8JC.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D9WW1nuK.js";import"./index-CI2v-OHi.js";import"./index-C8kYWl08.js";import"./RechartsWrapper-DWiBkmNT.js";import"./axisSelectors-BL9j1q_s.js";import"./polarAxisSelectors-BaYZz0Db.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WYb3Gpzc.js";import"./index-DOOqjhir.js";import"./index-oNHOIOQ3.js";import"./renderedTicksSlice-BZ-M56u2.js";import"./index-BGsw0Ftv.js";import"./fillDefinitions-DuiUWmO_.js";import"./CartesianChart-BmLE9-Ti.js";import"./chartDataContext-CrgErRNV.js";import"./CategoricalChart-94EyDXjC.js";import"./CartesianAxis-Cf-kMOxY.js";import"./Layer-dci7yhTV.js";import"./Text-Cj8MWPZB.js";import"./ZIndexLayer-BA0RwsFF.js";import"./Label-D96q3lPa.js";import"./types-DJvVr2ik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-CSokdeEe.js";import"./useAnimationId-BDxQsmUM.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
