import{r as i,R as e}from"./iframe-CYqf7mCk.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-sFpZVrpV.js";import{R as C}from"./zIndexSlice-DqONaDym.js";import{L as s}from"./Line-CAMueTk1.js";import{X as p}from"./XAxis-D4F6ARWt.js";import{T as c}from"./Tooltip-BT4h6zXv.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-MrhJX1tl.js";import"./resolveDefaultProps-CLe8w6bx.js";import"./get-DkFe6FfX.js";import"./axisSelectors-0MzsLcU0.js";import"./redux-toolkit.esm-DwDObLqs.js";import"./index-D_Udw7MK.js";import"./index-kH8Oy67M.js";import"./polarAxisSelectors-C8joaj0_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-sfxRkdBj.js";import"./index-BMCYX_3W.js";import"./renderedTicksSlice-CfSrApxA.js";import"./index-DFnI_Eur.js";import"./fillDefinitions-CKd4-b3h.js";import"./CartesianChart-BnS7_Psl.js";import"./chartDataContext-Deqk0ZmC.js";import"./CategoricalChart-BF2mjcXC.js";import"./getRadiusAndStrokeWidthFromDot-BadEaWUU.js";import"./Layer-Co0QsTXH.js";import"./Curve-C_cMLSJv.js";import"./types-DLpWs_5n.js";import"./step-CwCAoWC2.js";import"./path-BBMZd4YL.js";import"./useAnimationId-rGhL81YG.js";import"./dataEntryStyles-C2j3c6JQ.js";import"./Label-DE37C7u-.js";import"./Text-D__sUIgm.js";import"./ZIndexLayer-hE2UqFuc.js";import"./ActivePoints-D-Ja7ZYv.js";import"./Dot-Dkxk--mG.js";import"./activeStyles-DQlaU700.js";import"./Symbols-RjR-7sAH.js";import"./symbol-Begw4ikV.js";import"./ErrorBarContext-DUdGpw6Q.js";import"./SetGraphicalItem-D2tte9xz.js";import"./ActiveShapeUtils-B9hUjzBn.js";import"./useEffectiveDataKey-DiTs3qOn.js";import"./CartesianAxis-CJUyJrQZ.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DAQYuwGE.js";import"./Rectangle-z1ndl9OZ.js";import"./util-Dxo8gN5i.js";import"./Sector-B1PPvQK0.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
