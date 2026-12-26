import{r as i,R as e}from"./iframe-B5PIMhaO.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BZVx_4-y.js";import{R as C}from"./zIndexSlice-DG3QQYQ_.js";import{L as s}from"./Line-C9rdRU9l.js";import{X as p}from"./XAxis-BIuK5US-.js";import{T as c}from"./Tooltip-DvbZkp0X.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BRUF3hpR.js";import"./resolveDefaultProps-BvRQ5GC2.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DozcqWHe.js";import"./redux-toolkit.esm-DS0RrPre.js";import"./index-CluwFTu_.js";import"./index-D9TBnxl1.js";import"./viewport-BWZ6fjbP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-fSG8WKK1.js";import"./index-D836eFXJ.js";import"./renderedTicksSlice-cb_Ll5co.js";import"./index-Bal3-ZBs.js";import"./fillDefinitions-CY2ZwvAT.js";import"./CartesianChart-DLnkWsKM.js";import"./chartDataContext-BoV20NFA.js";import"./CategoricalChart-CGjmywrO.js";import"./once-Cymp7K-m.js";import"./Layer-Dknfundc.js";import"./Curve-Cxdrmgji.js";import"./types-DqPeCamK.js";import"./step-D7sij32V.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-krozGg96.js";import"./useAnimationId-ZKpYxT6V.js";import"./dataEntryStyles-D58zXSBU.js";import"./Label-Bm1FeSNs.js";import"./Text-wqU9-XbC.js";import"./ZIndexLayer-CdIHwnAB.js";import"./ActivePoints-YqdHkuxm.js";import"./Dot-qB1pTEEq.js";import"./Symbols-CYtRCA8H.js";import"./symbol-DdX7htoy.js";import"./activeStyles-DuFeQuBE.js";import"./ErrorBarContext-Cx_lfvtT.js";import"./SetGraphicalItem-BCQO-gqK.js";import"./useIsDotOffScreen-CNxrPdT1.js";import"./ActiveShapeUtils-Bs8b6uGf.js";import"./useEffectiveDataKey-qinnSO25.js";import"./CartesianAxis-oBNZ1iS_.js";import"./tags-1ets24TJ.js";import"./getTicks-CbDZQY7T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dbw0dCPE.js";import"./Rectangle-CP0-9zFo.js";import"./util-Dxo8gN5i.js";import"./Sector-DGEaZHOA.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
