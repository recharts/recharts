import{r as i,R as e}from"./iframe-JM72F1Sa.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BaH4jig0.js";import{R as C}from"./zIndexSlice-B9GomPeq.js";import{L as s}from"./Line-Ggldaya3.js";import{X as p}from"./XAxis-CJlrnCfv.js";import{T as c}from"./Tooltip-cHv8uB9s.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BoH10ey3.js";import"./resolveDefaultProps-DLkgwWUp.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BruZzWIN.js";import"./redux-toolkit.esm-CyNCZEXq.js";import"./index-DpywHXEf.js";import"./index-BXSvCEQ0.js";import"./viewport-DhOfJVBU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bbp20cez.js";import"./index-DjHkISQa.js";import"./renderedTicksSlice-oayBxs1M.js";import"./index-D5xuqwQA.js";import"./fillDefinitions-Dyvj0SXi.js";import"./CartesianChart-COuM1E7f.js";import"./chartDataContext-CZcPGBe6.js";import"./CategoricalChart-BPAtCmB_.js";import"./once-Cymp7K-m.js";import"./Layer-BSz83lEY.js";import"./Curve-DTB3-UvZ.js";import"./types-BleA0igh.js";import"./step-CU6g2b6k.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Quynuvzz.js";import"./useAnimationId-CpEyv01l.js";import"./dataEntryStyles-DFqv3yfa.js";import"./Label-Dz5CpRWf.js";import"./Text-B2IPzFVf.js";import"./ZIndexLayer-DyZBrmW-.js";import"./ActivePoints-BP66RvmH.js";import"./Dot-tW8yIF8B.js";import"./Symbols-DFJ-zIEU.js";import"./symbol-BmUZlZTm.js";import"./activeStyles-B77PHig1.js";import"./ErrorBarContext-hT3hp6yE.js";import"./SetGraphicalItem-Cl7-hTzy.js";import"./useIsDotOffScreen-CUN1Sm1D.js";import"./ActiveShapeUtils-DuFMB3Ch.js";import"./useEffectiveDataKey-BySj-hrB.js";import"./CartesianAxis-DS4gOFSz.js";import"./tags-1ets24TJ.js";import"./getTicks-JOIZ3cNE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BS9UCocP.js";import"./Rectangle-Ccnhz6G8.js";import"./util-Dxo8gN5i.js";import"./Sector-BhYcpKQH.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
