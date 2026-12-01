import{r as i,R as e}from"./iframe-B_uPn9bG.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-COvwplSw.js";import{R as C}from"./zIndexSlice-CuDQmpMJ.js";import{L as s}from"./Line-F0S-7B7a.js";import{X as p}from"./XAxis-B_0-STYe.js";import{T as c}from"./Tooltip-DklEia1s.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-9qf739kQ.js";import"./resolveDefaultProps-D9mgShxD.js";import"./get-CjriyByo.js";import"./axisSelectors-Bak3mNNX.js";import"./redux-toolkit.esm--yLHUBGv.js";import"./index-DJpwXw-W.js";import"./index-DJv-wBOo.js";import"./polarAxisSelectors-B6moUGe2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr_Sv6iM.js";import"./index-BWDCo9pX.js";import"./index-mqoT-TYz.js";import"./renderedTicksSlice-k-amvS1J.js";import"./index-Bj-j5vI-.js";import"./fillDefinitions-DQbfkwNN.js";import"./CartesianChart-B4RZfvSe.js";import"./chartDataContext-Do3DLpRu.js";import"./CategoricalChart-CZZs61z5.js";import"./getRadiusAndStrokeWidthFromDot-DQdunC59.js";import"./Layer--XHoncsl.js";import"./Curve-BU05TiPn.js";import"./types-B6YFCEnB.js";import"./step-CrkIWiXR.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D4Wl-1rM.js";import"./dataEntryStyles-B7FHIT6_.js";import"./Label-CnzuQqb0.js";import"./Text-Wgf0Ec7A.js";import"./ZIndexLayer-DORQRP57.js";import"./ActivePoints-B-1Mcx70.js";import"./Dot-BdEy85DG.js";import"./activeStyles-DW7ljsaC.js";import"./useAnimationId-C3W-xfHh.js";import"./Symbols-D4E2a7G9.js";import"./symbol-CyzOz5sR.js";import"./ErrorBarContext-Dvh0nywF.js";import"./SetGraphicalItem-DS73EVe5.js";import"./ActiveShapeUtils-DTY_zhCi.js";import"./useEffectiveDataKey-Dt6OHyyu.js";import"./CartesianAxis-D1Ka-rrL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DjugaH5F.js";import"./uniqBy-Bgo5fAz4.js";import"./iteratee-glMTku-k.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DMDFFDXu.js";import"./Rectangle-BBASs2aK.js";import"./util-Dxo8gN5i.js";import"./Sector-C72IcZAC.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
