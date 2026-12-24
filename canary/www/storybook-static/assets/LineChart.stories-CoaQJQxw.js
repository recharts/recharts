import{r as i,R as e}from"./iframe-DiYKDWsa.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-IEjmIxF1.js";import{R as C}from"./zIndexSlice-CPNsF5uL.js";import{L as s}from"./Line-DqsupVpS.js";import{X as p}from"./XAxis-Bzu6Ttp6.js";import{T as c}from"./Tooltip-ja6fzKQE.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Hxcm92As.js";import"./resolveDefaultProps-D-bxjqET.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CGH60tX3.js";import"./redux-toolkit.esm-B6_b5OLD.js";import"./index-DXLijPjX.js";import"./index-CrLpR6VL.js";import"./polarAxisSelectors-rJXIdn4O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Z74IntVz.js";import"./index-BiYQhqPj.js";import"./renderedTicksSlice-zyC3cLOb.js";import"./index-gSgK5ZEw.js";import"./fillDefinitions-B24oltNW.js";import"./CartesianChart-BXZCnTYp.js";import"./chartDataContext-CNhBvr5P.js";import"./CategoricalChart-HUaxEgfV.js";import"./useIsDotOffScreen-Dm9JVCIa.js";import"./dataEntryStyles-Dfar-6Qn.js";import"./Label-Ba7k4_NQ.js";import"./Text-B5bZl3xM.js";import"./ZIndexLayer-D3gK84VN.js";import"./Layer-BUoLrl7M.js";import"./Curve-Dz8vUehM.js";import"./types-BiZ7AU0l.js";import"./step-BoIpFJzU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CwT-r0dI.js";import"./ActivePoints-BX4V5QfK.js";import"./Dot-C__6zPsY.js";import"./Symbols-DUe2krQt.js";import"./symbol-egHDLnx0.js";import"./activeStyles-CI1XEyuv.js";import"./ErrorBarContext-C33fL2Gb.js";import"./SetGraphicalItem-7wuEt-4n.js";import"./ActiveShapeUtils-BJYmbgSV.js";import"./useEffectiveDataKey-BRgcldWM.js";import"./CartesianAxis-D1oHYV-o.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-ByBi95Wf.js";import"./Rectangle-DWgeBfac.js";import"./util-Dxo8gN5i.js";import"./Sector-D-IWC2UK.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Se as __namedExportsOrder,Ie as default};
