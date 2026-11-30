import{R as e}from"./iframe-B4yh2FVs.js";import{R as m}from"./zIndexSlice-DPAduVPK.js";import{C as s}from"./ComposedChart-DJe9V403.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bc4S70Gb.js";import{X as f}from"./XAxis-DHrzZyZA.js";import{Y as l}from"./YAxis-Cp2tf7lh.js";import{R as d}from"./ReferenceDot-BS7jy-0Q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUFt5jwo.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C8j-R-QU.js";import"./index-Cju0Bgk5.js";import"./index-CTDQp-o3.js";import"./RechartsWrapper-DAZ0AKJC.js";import"./axisSelectors-D1v0TlAL.js";import"./polarAxisSelectors-Vc_o3rPc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CbNldee1.js";import"./index-D0qX2dpI.js";import"./index-zz9ICnW3.js";import"./renderedTicksSlice-ByQNEs7U.js";import"./index-WAeiQzN4.js";import"./fillDefinitions-DKzCkUjs.js";import"./CartesianChart-DJw9V3Z_.js";import"./chartDataContext-CnnCxC6r.js";import"./CategoricalChart-CK-fUtCL.js";import"./CartesianAxis-CEqW0X3z.js";import"./Layer-B4HJyDhX.js";import"./Text-BIIgAYof.js";import"./ZIndexLayer-CSyJzwDR.js";import"./Label-BXmCYCHN.js";import"./types-DN-y5iUS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-C4vc7wkh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
