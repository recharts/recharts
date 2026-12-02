import{r as i,R as e}from"./iframe-CnHBErZP.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-GW1sNOdE.js";import{R as C}from"./zIndexSlice-D8bRGdqu.js";import{L as s}from"./Line-CRLB4eJG.js";import{X as p}from"./XAxis-D5G7_rSG.js";import{T as c}from"./Tooltip-DqEVoetp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BsOIxC0T.js";import"./resolveDefaultProps-DFuZL2FR.js";import"./get-cmkoey9f.js";import"./axisSelectors-CPEkDDl9.js";import"./redux-toolkit.esm-B0TdJgHx.js";import"./index-C0wEowCW.js";import"./index-Igi17d_M.js";import"./polarAxisSelectors-CFlGBGns.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BN4FGTtD.js";import"./index-DKAiSXlQ.js";import"./index-ZhcGyP8v.js";import"./renderedTicksSlice-CeoIg3_0.js";import"./index-BE9_dK_V.js";import"./fillDefinitions-D8DiO8sh.js";import"./CartesianChart-Cw7BBLV6.js";import"./chartDataContext-cqu8cDje.js";import"./CategoricalChart-DEovEIRw.js";import"./getRadiusAndStrokeWidthFromDot-DUQWvfBa.js";import"./Layer-gGVSn6_D.js";import"./Curve-DlR6rGE8.js";import"./types-DeXIhCLj.js";import"./step-ByHZyFYS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C9mZoGjB.js";import"./dataEntryStyles-B80gy-7p.js";import"./Label-DBO28X7V.js";import"./Text-BLVvkBGv.js";import"./ZIndexLayer-B1gQQKU0.js";import"./ActivePoints-COhIGSuA.js";import"./Dot-DqgRkjzF.js";import"./activeStyles-CdT17Vc2.js";import"./useAnimationId-D7i8gVLi.js";import"./Symbols-aPwTak1X.js";import"./symbol-OLhKE67T.js";import"./ErrorBarContext-D-3fIrTf.js";import"./SetGraphicalItem-BLFArc4k.js";import"./ActiveShapeUtils-BglqV0BD.js";import"./useEffectiveDataKey-Br8WJoO1.js";import"./CartesianAxis-CiI3ApCM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DzKQVG1O.js";import"./uniqBy-C6QbutsO.js";import"./iteratee-CGcbAvHF.js";import"./isArguments-D_mRQkS-.js";import"./Cross-EBHRKDb2.js";import"./Rectangle-DFFEcJSB.js";import"./util-Dxo8gN5i.js";import"./Sector-kLZTWH9w.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
