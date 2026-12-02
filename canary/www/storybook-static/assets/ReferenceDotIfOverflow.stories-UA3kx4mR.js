import{R as e}from"./iframe-CWoGHxf8.js";import{R as m}from"./zIndexSlice-BQX3XsHd.js";import{C as s}from"./ComposedChart-xbwkQjsS.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-xDglbGY6.js";import{X as f}from"./XAxis-DrCM7Dxi.js";import{Y as l}from"./YAxis-BTGC2KHI.js";import{R as d}from"./ReferenceDot-CLE43Vkq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8kwQDZ0.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DAvHi9Tt.js";import"./index-qq_kMHS9.js";import"./index-ls4pvsPr.js";import"./RechartsWrapper-CeBqwotp.js";import"./axisSelectors-BXC-MjEC.js";import"./polarAxisSelectors-DBTLOwpK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4_dKfFtP.js";import"./index-Lu2Mpd1b.js";import"./index-ewOs-ZSe.js";import"./renderedTicksSlice-Dzr_8ptJ.js";import"./index-D93Ue2bV.js";import"./fillDefinitions-CHN_OuMN.js";import"./CartesianChart-CXI-ZOTq.js";import"./chartDataContext-BIx7qMNO.js";import"./CategoricalChart-f5ggZM58.js";import"./CartesianAxis-OaNfMQKj.js";import"./Layer-DRjEr_2A.js";import"./Text-CJoMYxzc.js";import"./ZIndexLayer-ClJp8mwf.js";import"./Label-Cg31yUBV.js";import"./types-Cf-rVkLv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-I0LW440a.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
