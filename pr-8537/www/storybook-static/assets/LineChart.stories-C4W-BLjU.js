import{r as i,R as e}from"./iframe-yFxndowK.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-B43kTPgu.js";import{R as C}from"./zIndexSlice-BBIWN-GI.js";import{L as s}from"./Line-PS1UeKrJ.js";import{X as p}from"./XAxis-Bu-3v3cL.js";import{T as c}from"./Tooltip-D2Pc9DXl.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-COlhSi04.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./axisSelectors-4hDmUW9A.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DwKCI3nQ.js";import"./index-tBYA-U_2.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./getRadiusAndStrokeWidthFromDot-Bs8RKCAO.js";import"./Layer-IjQ2Gg7z.js";import"./Curve-gd6n7raO.js";import"./types-DfM4SGLD.js";import"./step-D7nps890.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CdBniuIs.js";import"./dataEntryStyles-BnmJifg4.js";import"./Label-uHM-iDtn.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./ActivePoints-Dchhf8TC.js";import"./Dot-8xECrmlG.js";import"./activeStyles-DWrYPpWR.js";import"./Symbols-D4tQZZo2.js";import"./symbol-Bl_0yEbX.js";import"./ErrorBarContext-CqT2yI1P.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./useEffectiveDataKey-D0X-dGIu.js";import"./CartesianAxis-C4loAsQ6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BHuB1WfH.js";import"./Rectangle-DbkJfeWK.js";import"./util-Dxo8gN5i.js";import"./Sector-ChLENB-U.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
