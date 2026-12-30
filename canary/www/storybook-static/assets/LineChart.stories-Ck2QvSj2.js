import{r as i,R as e}from"./iframe-FppEV80T.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-F0Jvp5cw.js";import{R as C}from"./zIndexSlice-4ODhhyqZ.js";import{L as s}from"./Line-BwehBRFg.js";import{X as p}from"./XAxis-BlkSF5cB.js";import{T as c}from"./Tooltip-C4paNopq.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BobSd1TD.js";import"./resolveDefaultProps-CHqAPZW0.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BWQtFpeL.js";import"./redux-toolkit.esm-DV7o1pMv.js";import"./index-k-VVBh8x.js";import"./index-C5mFD7Tz.js";import"./viewport-B4aPPLXN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D1WhwLM0.js";import"./index-DLGoMHb1.js";import"./renderedTicksSlice--2WoD8On.js";import"./index-Dsx25XuI.js";import"./fillDefinitions-CHAbJleQ.js";import"./CartesianChart-OoZ4rzEB.js";import"./chartDataContext-DdpnJkT-.js";import"./CategoricalChart-DlNeZrN1.js";import"./once-Cymp7K-m.js";import"./Layer-DbycnmHj.js";import"./Curve-BkpinkXS.js";import"./types-DckNDSfl.js";import"./step-Dc66dt-j.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Dd7GPkaX.js";import"./useAnimationId-BWlOWJPD.js";import"./dataEntryStyles-CV1fx7B5.js";import"./Label-Dslnqrll.js";import"./Text-CajZn3J_.js";import"./ZIndexLayer-CUOyFvzE.js";import"./ActivePoints-RB8qjm6G.js";import"./Dot-Cj14JMr4.js";import"./Symbols-c1-VNvia.js";import"./symbol-CAapQOfq.js";import"./activeStyles-D35ap-91.js";import"./ErrorBarContext-zlGVc4JM.js";import"./SetGraphicalItem-0YXqP8N0.js";import"./useIsDotOffScreen-BBC0zDeQ.js";import"./ActiveShapeUtils-BN48Q5bY.js";import"./useEffectiveDataKey-CY-0So-4.js";import"./CartesianAxis-VCXyr154.js";import"./tags-1ets24TJ.js";import"./getTicks-B6locHyC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DIWJtuIf.js";import"./Rectangle-Ck2pfeeb.js";import"./util-Dxo8gN5i.js";import"./Sector-CyAVxSkT.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
