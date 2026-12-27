import{r as i,R as e}from"./iframe-ByZRKe2t.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-sdNxVaG1.js";import{R as C}from"./zIndexSlice-BI763qeY.js";import{L as s}from"./Line-DrVY7emk.js";import{X as p}from"./XAxis-ia2Vx7qP.js";import{T as c}from"./Tooltip-BV9W0Fte.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_LVT2Dw.js";import"./resolveDefaultProps-DzJe5H0G.js";import"./get-DkFe6FfX.js";import"./axisSelectors-_X81CmoR.js";import"./redux-toolkit.esm-BonSsmvG.js";import"./index-CVpX0tUM.js";import"./index-DnUNRZTF.js";import"./viewport-ZEgbgYoS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CvQmq-62.js";import"./index-DMqk9Ude.js";import"./renderedTicksSlice-BlRDP4sW.js";import"./index-CtKVFtXY.js";import"./fillDefinitions-PBnQ_QdS.js";import"./CartesianChart-CuWjXuhH.js";import"./chartDataContext-Cu69_zy9.js";import"./CategoricalChart-DO7Anvfd.js";import"./once-Cymp7K-m.js";import"./Layer-BvF49DIU.js";import"./Curve-271_bd5_.js";import"./types-KOVht2dx.js";import"./step-ejeYM7Wn.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Jfqeb_9O.js";import"./useAnimationId-U8vWybuk.js";import"./dataEntryStyles-pDBEJZNW.js";import"./Label-slJTpkZW.js";import"./Text-BZRbid5O.js";import"./ZIndexLayer-Cr1cPCjx.js";import"./ActivePoints-C8cIWNiS.js";import"./Dot-CT3b2GAO.js";import"./Symbols-HOdev2to.js";import"./symbol-DGb7d8nr.js";import"./activeStyles-CxywsuGm.js";import"./ErrorBarContext-DTHdi8rn.js";import"./SetGraphicalItem-DAZGnv-c.js";import"./useIsDotOffScreen-DS_0dLJ4.js";import"./ActiveShapeUtils-DCDWshdd.js";import"./useEffectiveDataKey-BC966VES.js";import"./CartesianAxis-5zfA59SD.js";import"./tags-1ets24TJ.js";import"./getTicks-Dp7ydBjM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-tsb-vkRN.js";import"./Rectangle-QQQE_Mjy.js";import"./util-Dxo8gN5i.js";import"./Sector-DjO3Atu-.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
