import{r as i,R as e}from"./iframe-BBzanN8k.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DxxYTMut.js";import{R as C}from"./zIndexSlice-cFjwfXIR.js";import{L as s}from"./Line-C2Zs7pIx.js";import{X as p}from"./XAxis-BUQpBu7N.js";import{T as c}from"./Tooltip-Bf8ToQmF.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_udMZoZ.js";import"./resolveDefaultProps-BjTO9z8x.js";import"./get-cmkoey9f.js";import"./axisSelectors-B_MOE-tS.js";import"./redux-toolkit.esm-32Oiji43.js";import"./index-D3Y0r9RO.js";import"./index-DFtuFGXl.js";import"./polarAxisSelectors-CX9QeYXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6T6vF5m.js";import"./index-BUuYb-bH.js";import"./index-B2v3fAFL.js";import"./renderedTicksSlice-dGF6_ia-.js";import"./index-Dn-6NWpA.js";import"./fillDefinitions-ClhUyiku.js";import"./CartesianChart-nYlki0S5.js";import"./chartDataContext-DjwOGjcx.js";import"./CategoricalChart-D8OmtX5O.js";import"./getRadiusAndStrokeWidthFromDot-BIUdEzCg.js";import"./Layer-B7gO5TWi.js";import"./Curve-CI4ygxm8.js";import"./types-B0qAzGw7.js";import"./step-gjW95bTc.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-2xUBhTuH.js";import"./dataEntryStyles-BoFniryL.js";import"./Label-CH3_4WLq.js";import"./Text-CbbPb3X-.js";import"./ZIndexLayer-BUkjx6-Q.js";import"./ActivePoints-CrfARb0n.js";import"./Dot-CKxThBzh.js";import"./activeStyles-DaO2yu8P.js";import"./useAnimationId-6CLyznB1.js";import"./Symbols-tyS_Dk10.js";import"./symbol-Ht3c4w6y.js";import"./ErrorBarContext-CzPaz9KF.js";import"./SetGraphicalItem-DQ-mLK82.js";import"./ActiveShapeUtils-CHUY6bj3.js";import"./useEffectiveDataKey-CjT_xaN8.js";import"./CartesianAxis-B6BN_L1j.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-XZ_SnrMA.js";import"./uniqBy-uLjImQA0.js";import"./iteratee-CFuCwZgc.js";import"./isArguments-D_mRQkS-.js";import"./Cross-FjDozTVY.js";import"./Rectangle-B-_PcjlQ.js";import"./util-Dxo8gN5i.js";import"./Sector-CnWAnUgb.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
