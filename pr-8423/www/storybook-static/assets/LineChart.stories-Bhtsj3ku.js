import{r as i,R as e}from"./iframe-DhqV9gzv.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CYRNKsH-.js";import{R as C}from"./zIndexSlice-BhSFPFDD.js";import{L as s}from"./Line-B6Fp_pIm.js";import{X as p}from"./XAxis-BpQGxk52.js";import{T as c}from"./Tooltip-B6GC4HJ6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cjz9HYn3.js";import"./resolveDefaultProps-SRSzQmrH.js";import"./get-cmkoey9f.js";import"./axisSelectors-DzjEyhHy.js";import"./redux-toolkit.esm-BMPwvYrK.js";import"./index-BzivVu23.js";import"./index-DMeoVQ7A.js";import"./polarAxisSelectors-CVXMRb-7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CeY19Axu.js";import"./index-KO7RjVC1.js";import"./index-BJWo88xO.js";import"./renderedTicksSlice-C0npLeuS.js";import"./index-4RSRugqe.js";import"./fillDefinitions-tGmg8hiY.js";import"./CartesianChart-0xIjC6fF.js";import"./chartDataContext-i2oHg9bg.js";import"./CategoricalChart--RpEgqDL.js";import"./getRadiusAndStrokeWidthFromDot-MMeKeUbl.js";import"./Layer-DKYE9eq6.js";import"./Curve-B71uvI4m.js";import"./types-BI-73Iye.js";import"./step-Xm2MI_oB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CAKZnMwt.js";import"./dataEntryStyles-QfBl_nmf.js";import"./Label-vvPW8dR-.js";import"./Text-o_a5Yh88.js";import"./ZIndexLayer-Dsj6a1zr.js";import"./ActivePoints-aep698xt.js";import"./Dot-C8uq3bIO.js";import"./activeStyles-IP6YB37F.js";import"./useAnimationId-Lvr85IUX.js";import"./Symbols-DrJqL7xv.js";import"./symbol-DnsBdN2V.js";import"./ErrorBarContext-BkfS7f99.js";import"./SetGraphicalItem-B7S5-U1k.js";import"./ActiveShapeUtils-D_peyJwU.js";import"./useEffectiveDataKey-SNy5LTjQ.js";import"./CartesianAxis-ZNR-DmOJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-hRTII99Q.js";import"./uniqBy-1y9XYxtC.js";import"./iteratee-Cb4RQX5e.js";import"./isArguments-D_mRQkS-.js";import"./Cross-ZL3iYZae.js";import"./Rectangle-Bb-W63Uu.js";import"./util-Dxo8gN5i.js";import"./Sector-DkZG8DIV.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Oe as __namedExportsOrder,Ke as default};
