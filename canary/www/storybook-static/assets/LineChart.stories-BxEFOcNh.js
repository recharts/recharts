import{r as i,R as e}from"./iframe-BthJJtMy.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DdPYMD_1.js";import{R as C}from"./zIndexSlice-DuSzC55-.js";import{L as s}from"./Line-CcJ50plZ.js";import{X as p}from"./XAxis-D2GHjuBf.js";import{T as c}from"./Tooltip-CpDASSiZ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CwtoOEQw.js";import"./resolveDefaultProps-DDR7hVnD.js";import"./get-CjriyByo.js";import"./axisSelectors-D3Jak8_3.js";import"./redux-toolkit.esm-zaIatNPm.js";import"./index-DdQqCLDf.js";import"./index-cBtFJDmf.js";import"./polarAxisSelectors-DMaZFOS9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BMBwCCuu.js";import"./index-D2WGxqzL.js";import"./index-BJ0i3tu6.js";import"./renderedTicksSlice-_S0M9Blt.js";import"./index-CqRnu5if.js";import"./fillDefinitions-DXNHL-kL.js";import"./CartesianChart-93tj7HfB.js";import"./chartDataContext-EWg6049N.js";import"./CategoricalChart-BzCPgZiD.js";import"./getRadiusAndStrokeWidthFromDot-ByS1twsY.js";import"./Layer-DGSZXcBi.js";import"./Curve-Bzmhi7Cr.js";import"./types-DtoYKPT3.js";import"./step-tuVLjIMl.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CuHjdOvE.js";import"./Label-BB6tQ8QD.js";import"./Text-C0_peqyI.js";import"./ZIndexLayer-DKAOaPHG.js";import"./ActivePoints-Dci9Xp__.js";import"./Dot-BA2qd1v6.js";import"./activeStyles-zzV9HTJz.js";import"./useAnimationId-DFDtHr-t.js";import"./Symbols-BRI11Y-A.js";import"./symbol-CnjbTwih.js";import"./ErrorBarContext-D_1OtZZ8.js";import"./SetGraphicalItem-BS_Qt6oA.js";import"./ActiveShapeUtils-gu2jr2_U.js";import"./useEffectiveDataKey-C1sQD_FN.js";import"./CartesianAxis-ClGC_kWO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BgBEF3-w.js";import"./uniqBy-D72LkQs5.js";import"./iteratee-BSnsD20z.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CiBofG0A.js";import"./Rectangle-Dg77FM7F.js";import"./util-Dxo8gN5i.js";import"./Sector-D0UoKwNy.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
