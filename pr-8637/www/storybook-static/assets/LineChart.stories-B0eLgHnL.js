import{r as i,R as e}from"./iframe-DKfWmdvi.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BYqHri5P.js";import{R as C}from"./zIndexSlice-CUnOPIRJ.js";import{L as s}from"./Line-CI4dgESP.js";import{X as p}from"./XAxis-BvkJAfc3.js";import{T as c}from"./Tooltip-DjW94udG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-oqs0oavw.js";import"./resolveDefaultProps-CFn7k3XP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C4CzJMJd.js";import"./redux-toolkit.esm-C5UdRQZV.js";import"./index-ZcXpjde9.js";import"./index-I412K3th.js";import"./polarAxisSelectors-Da2PlsFL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CE7KIYsb.js";import"./index-C63ad0el.js";import"./renderedTicksSlice-mH_Zw1GV.js";import"./index-rCATuMua.js";import"./fillDefinitions-CsyY_oWS.js";import"./CartesianChart-J913Km0a.js";import"./chartDataContext-BhQBiokU.js";import"./CategoricalChart-tBHSxtRi.js";import"./getMaxDotSize-CR1lofSn.js";import"./dataEntryStyles-CR5HIZll.js";import"./Label-D1XJ3xSM.js";import"./Text-BwZhCItz.js";import"./ZIndexLayer-MTGwGPCS.js";import"./Layer-C6bs_452.js";import"./Curve-DqzSm646.js";import"./types-Cgzs9cHB.js";import"./step-CQp5LIta.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6Q34_4G.js";import"./ActivePoints-B86yFLkm.js";import"./Dot-BS0eHM4I.js";import"./Symbols-C1S2L5Mr.js";import"./symbol-tV7NdfiL.js";import"./activeStyles-DW24g7M-.js";import"./ErrorBarContext-1Qh_3AfZ.js";import"./SetGraphicalItem-BQ-reODA.js";import"./ActiveShapeUtils-BU1RAlvM.js";import"./useEffectiveDataKey-CCQv9qAq.js";import"./CartesianAxis-DtKFrelA.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bq-HDaC2.js";import"./Rectangle-9D7JmBif.js";import"./util-Dxo8gN5i.js";import"./Sector-BWOjGiik.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
