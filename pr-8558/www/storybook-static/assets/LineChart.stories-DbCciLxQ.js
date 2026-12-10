import{r as i,R as e}from"./iframe-CIMp-HkY.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BO8bEfb6.js";import{R as C}from"./zIndexSlice-DISLQLAT.js";import{L as s}from"./Line-Ste2fdZ2.js";import{X as p}from"./XAxis-CUO0oaUe.js";import{T as c}from"./Tooltip-A_wkPKa3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C-giC2GA.js";import"./resolveDefaultProps-Cpm5A8Sb.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DjBr709o.js";import"./redux-toolkit.esm-DVOp4FvO.js";import"./index-DpdqKBfb.js";import"./index-CJ-ZEkC-.js";import"./polarAxisSelectors-BNpkcZiG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D6CngCdM.js";import"./index-C0IyieNe.js";import"./renderedTicksSlice-BphhEPPG.js";import"./index-BHKxwkSS.js";import"./fillDefinitions-DORMw-eX.js";import"./CartesianChart-DqNMRKDi.js";import"./chartDataContext-D1_G-USB.js";import"./CategoricalChart-DPVj83AT.js";import"./getRadiusAndStrokeWidthFromDot-BjhCCgU5.js";import"./Layer-DeG15ZTs.js";import"./Curve-ZRu7ax33.js";import"./types-C1JrZNsU.js";import"./step-9xB8hErs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BfDw3FAi.js";import"./dataEntryStyles-BPNoRycV.js";import"./Label-DpDWA95M.js";import"./Text-BDjBHG4o.js";import"./ZIndexLayer-5rt-DVi2.js";import"./ActivePoints-BMl_D1cr.js";import"./Dot-DmE4tN1b.js";import"./activeStyles-D58RloD1.js";import"./Symbols-D63v5HWL.js";import"./symbol-CM6Ymgnb.js";import"./ErrorBarContext-U9MIu6FQ.js";import"./SetGraphicalItem-D9Z8e6Mf.js";import"./ActiveShapeUtils-CNJGne9Z.js";import"./useEffectiveDataKey-FOpjEjCM.js";import"./CartesianAxis-CchmnNnQ.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DNwbz3Dh.js";import"./Rectangle-Dk7nBQom.js";import"./util-Dxo8gN5i.js";import"./Sector-BqRVobsU.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
