import{r as i,R as e}from"./iframe-DCEFe9RD.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CQHOPLOn.js";import{R as C}from"./zIndexSlice-BTJnuKlh.js";import{L as s}from"./Line-Ddx2qC7x.js";import{X as p}from"./XAxis-Dh01aYO6.js";import{T as c}from"./Tooltip-B7vo3QN3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bx6m789_.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./axisSelectors-ASFTPRoA.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C46jlwvg.js";import"./index-Mq8agWn6.js";import"./index-CoBLRkhD.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./chartDataContext-DAWe3a3F.js";import"./CategoricalChart-JPwozMpJ.js";import"./getRadiusAndStrokeWidthFromDot-Ca6Od5P0.js";import"./Layer-B8xs5iP8.js";import"./Curve-DqruI23d.js";import"./types-B_wT6B8A.js";import"./step--DuUXDhh.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-lOL7NVkJ.js";import"./Label-2yaQ3wf-.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./ActivePoints-Dgmg1MDI.js";import"./Dot-BOjD-lCu.js";import"./activeStyles-DBmZ4PcW.js";import"./useAnimationId-CIU2VcQU.js";import"./Symbols-oKkoNcZl.js";import"./symbol-lgpNUWhc.js";import"./ErrorBarContext-CZ9dHGO8.js";import"./SetGraphicalItem-9--k9baN.js";import"./ActiveShapeUtils-DZCKH5FD.js";import"./useEffectiveDataKey-B-c66m59.js";import"./CartesianAxis-r3vUqIgQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BFoXKcmg.js";import"./uniqBy-DI99KRwV.js";import"./iteratee-Bh9sbruO.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Dt15IIa5.js";import"./Rectangle-BXz-FoHe.js";import"./util-Dxo8gN5i.js";import"./Sector-DC327ZBS.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Ke as __namedExportsOrder,we as default};
