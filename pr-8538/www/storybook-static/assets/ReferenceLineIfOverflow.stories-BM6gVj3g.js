import{R as e}from"./iframe-BMava3DE.js";import{R as a}from"./zIndexSlice-CApKp078.js";import{C as p}from"./ComposedChart-2xQgA60a.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-d7v29jH1.js";import{X as f}from"./XAxis-ByXclSB-.js";import{Y as l}from"./YAxis-zPLuZUNH.js";import{L as d}from"./Line-7-_eboZ6.js";import{R as h}from"./ReferenceLine-MqWhtHkj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4fyMmEhK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BKApAzqy.js";import"./index-Dosbcytq.js";import"./index-ZmR1rOs6.js";import"./RechartsWrapper-Dmivv9eX.js";import"./axisSelectors-pTfBsWlI.js";import"./polarAxisSelectors-CkkTN-Em.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Gpgm8KG0.js";import"./index-COTgvlHN.js";import"./renderedTicksSlice-DzORy50D.js";import"./index-BZeoE-2F.js";import"./fillDefinitions-CiSF6uK4.js";import"./CartesianChart-Cl8Etp44.js";import"./chartDataContext-BozKVY4l.js";import"./CategoricalChart-nUPLIK49.js";import"./CartesianAxis-DDhg9nJ3.js";import"./tags-1ets24TJ.js";import"./Layer-DmWs44o6.js";import"./Text-bnbASbOY.js";import"./ZIndexLayer-7_ZkvGgu.js";import"./Label-CpRH5H92.js";import"./types-6Q69U2CS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CfbOXwsp.js";import"./Curve-CPLHqkPW.js";import"./step-BOm4Z1hj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DSBBnBTb.js";import"./dataEntryStyles-00TcN170.js";import"./ActivePoints-CU7Pas-1.js";import"./Dot-DLxVRd_l.js";import"./activeStyles-CvGFeNc-.js";import"./Symbols-DxQx_7BC.js";import"./symbol-D59aXtWK.js";import"./ErrorBarContext-BkmMld2w.js";import"./SetGraphicalItem-BCUwGc3b.js";import"./ActiveShapeUtils-DWsyoTGP.js";import"./useEffectiveDataKey-CVrdhLZG.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
