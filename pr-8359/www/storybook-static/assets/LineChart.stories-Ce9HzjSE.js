import{r as i,R as e}from"./iframe-BQp9AnkL.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BvJPIAU_.js";import{R as C}from"./zIndexSlice-D9wrM57n.js";import{L as s}from"./Line-BZsWd-Go.js";import{X as p}from"./XAxis-BH-adoyq.js";import{T as c}from"./Tooltip-C_i2GXWz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-1jly2IcK.js";import"./resolveDefaultProps-fP7-2mji.js";import"./get-CjriyByo.js";import"./axisSelectors-1gXggY_X.js";import"./redux-toolkit.esm-Cn35XGNh.js";import"./index-ubZTHwgm.js";import"./index-bFkhS2nS.js";import"./polarAxisSelectors-T84K88Va.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ydjON069.js";import"./index-ZFQ6GX62.js";import"./index-C6Q9mS4C.js";import"./renderedTicksSlice-HTJnYnNE.js";import"./index-BiKaegDd.js";import"./fillDefinitions-I5u7OrRY.js";import"./CartesianChart-0nrbAMn1.js";import"./chartDataContext-u1zejJMd.js";import"./CategoricalChart-BLmneoUF.js";import"./getRadiusAndStrokeWidthFromDot-Bjxq3hxO.js";import"./Layer-B_KOLTQx.js";import"./Curve-7NGs_5Ch.js";import"./types-HXvmeqY9.js";import"./step-DAGsje_C.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CafkW3ix.js";import"./dataEntryStyles-nxBiU6Af.js";import"./Label-oOM1mTcp.js";import"./Text-CAKUvfmy.js";import"./ZIndexLayer-jhG-fbGs.js";import"./ActivePoints-yAday5S7.js";import"./Dot-C_Cpc8Y-.js";import"./activeStyles-BaH7o0-P.js";import"./useAnimationId-CJe5RVzJ.js";import"./Symbols-2CTdILp9.js";import"./symbol-Dh55Irfr.js";import"./ErrorBarContext-Cc4wkcU2.js";import"./SetGraphicalItem-DR6MrOz4.js";import"./ActiveShapeUtils-Dfv9rwr2.js";import"./useEffectiveDataKey-qqgjgFc2.js";import"./CartesianAxis-ngxTJY09.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BUJvwAcY.js";import"./uniqBy-49nP1pe0.js";import"./iteratee-CjmEdIh3.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Do-dEvhe.js";import"./Rectangle-VEb7PpYV.js";import"./util-Dxo8gN5i.js";import"./Sector-DTKYmg9Y.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
