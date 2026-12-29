import{r as i,R as e}from"./iframe-CE30wJkH.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CmoZubOr.js";import{R as C}from"./zIndexSlice-CuoRFupd.js";import{L as s}from"./Line-h9mb_n_i.js";import{X as p}from"./XAxis-BStF43uH.js";import{T as c}from"./Tooltip-DHxVumF0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Y5_v8o-6.js";import"./resolveDefaultProps-qTH-B0FL.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cx7lOYIG.js";import"./redux-toolkit.esm-B2dMqkwe.js";import"./index-np7ec9ju.js";import"./index-B73d7Wj-.js";import"./viewport-DQWU9V8a.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DLGM_gSZ.js";import"./index--Yj5DNTS.js";import"./renderedTicksSlice-BWWWEA0b.js";import"./index-DandOPiY.js";import"./fillDefinitions-DlaXsMHM.js";import"./CartesianChart-DzY6zlLF.js";import"./chartDataContext-XJoGnfiO.js";import"./CategoricalChart-DfTtwx5j.js";import"./once-Cymp7K-m.js";import"./Layer-BhrmgyQm.js";import"./Curve-DsQuXdIw.js";import"./types-cMXtuxtn.js";import"./step-BMAIcd8O.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DmndC3QA.js";import"./useAnimationId-lZQrHqcO.js";import"./dataEntryStyles-C0yoUv24.js";import"./Label-Dluf6l4j.js";import"./Text-hbQ1VhZ5.js";import"./ZIndexLayer-PUvnz1eC.js";import"./ActivePoints-TsXLBYdZ.js";import"./Dot-Dv1IfH8l.js";import"./Symbols-Mfjcyrc2.js";import"./symbol-DBs44IHy.js";import"./activeStyles-D8o_A5o8.js";import"./ErrorBarContext-B6hxXpUJ.js";import"./SetGraphicalItem-Ds5jCRUz.js";import"./useIsDotOffScreen-W8rs5cC8.js";import"./ActiveShapeUtils-BIv2KQd5.js";import"./useEffectiveDataKey-BP8LuezO.js";import"./CartesianAxis-sSt89M5M.js";import"./tags-1ets24TJ.js";import"./getTicks-BfTHXF8L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-rYw1FH8L.js";import"./Rectangle-CetDW_1Z.js";import"./util-Dxo8gN5i.js";import"./Sector-T-RpBRH1.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
