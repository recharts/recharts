import{r as i,R as e}from"./iframe-DpS3XIa1.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-D5vu08No.js";import{R as C}from"./zIndexSlice-CrMGitA1.js";import{L as s}from"./Line-CEMs191H.js";import{X as p}from"./XAxis-88bYRJpa.js";import{T as c}from"./Tooltip-Bg57go2A.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BAzzZZIb.js";import"./resolveDefaultProps-BhbWHPaF.js";import"./get-cmkoey9f.js";import"./axisSelectors-Cee0owg6.js";import"./redux-toolkit.esm-NNXlac70.js";import"./index-DFre0jXn.js";import"./index-BbdNjvdy.js";import"./polarAxisSelectors-e6PPOggB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DVp9JGZG.js";import"./index-B_i1-b6d.js";import"./index-D2_0cV-w.js";import"./renderedTicksSlice-Cv3fL2TH.js";import"./index-DFEF8VO_.js";import"./fillDefinitions-DW4_678Z.js";import"./CartesianChart-DMBhZGun.js";import"./chartDataContext-sJ5cXnNz.js";import"./CategoricalChart-BiyYGMvu.js";import"./getRadiusAndStrokeWidthFromDot-DEf3HBUl.js";import"./Layer-BPBFMzVt.js";import"./Curve-CHaleHdT.js";import"./types-CtU59SB9.js";import"./step-ECtKkmmU.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DCB8RM-f.js";import"./dataEntryStyles-BYtwgndr.js";import"./Label-COg6Zxy9.js";import"./Text-B1QuarAK.js";import"./ZIndexLayer-CJgu-2q3.js";import"./ActivePoints-B0heuRPB.js";import"./Dot-Co9_Ew48.js";import"./activeStyles-bzQP3HgQ.js";import"./useAnimationId-Cp5unSKh.js";import"./Symbols-qDn6m_8_.js";import"./symbol-D9LA9mZV.js";import"./ErrorBarContext-D1oFTrHl.js";import"./SetGraphicalItem-DqzeNQpX.js";import"./ActiveShapeUtils-CV1uIIrY.js";import"./useEffectiveDataKey-C4AlZnry.js";import"./CartesianAxis-Cd6uIUQr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DqMbIaRj.js";import"./uniqBy-DyhAb69V.js";import"./iteratee-BjvPJp3y.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CcZeoNKT.js";import"./Rectangle-CcHDC5GY.js";import"./util-Dxo8gN5i.js";import"./Sector-SmMA0KDT.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
