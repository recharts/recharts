import{r as i,R as e}from"./iframe-CuNSiuYt.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Buq6P1e6.js";import{R as C}from"./zIndexSlice-Cc7xggiV.js";import{L as s}from"./Line-BKzFi3ba.js";import{X as p}from"./XAxis-COz_3JiT.js";import{T as c}from"./Tooltip-R5mU7kcD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_ZEtyMR.js";import"./resolveDefaultProps-C9MEJZTJ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BqyPZ_B5.js";import"./redux-toolkit.esm-YkPLmGyQ.js";import"./index-DpSgKF8g.js";import"./index-D1uoICac.js";import"./viewport-uVLi2Now.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C3WnY3HV.js";import"./index-9PdHD_QD.js";import"./renderedTicksSlice-BrukPISm.js";import"./index-0jC2nm-o.js";import"./fillDefinitions-CQ8G3OJb.js";import"./CartesianChart-MPXcqJ1y.js";import"./chartDataContext-ADO8M4Mx.js";import"./CategoricalChart-DSD3K0Mv.js";import"./once-Cymp7K-m.js";import"./Layer-AHpcJDok.js";import"./Curve-CyVOutF4.js";import"./types-D_ggksNf.js";import"./step-Cu5HHFAw.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DNBrsMIi.js";import"./useAnimationId-CMqlFmYP.js";import"./dataEntryStyles-CytFVv5c.js";import"./Label-DC2hEzNi.js";import"./Text-DFWz2ifN.js";import"./ZIndexLayer-KUGrHpSc.js";import"./ActivePoints-DFfRcxCR.js";import"./Dot-CJvph6ta.js";import"./Symbols-B6nhh0zp.js";import"./symbol-D8GUTbHh.js";import"./activeStyles-DMv41OrZ.js";import"./ErrorBarContext-B9SAivO4.js";import"./SetGraphicalItem-DEFY0Z6Q.js";import"./useIsDotOffScreen-BtXqGePo.js";import"./ActiveShapeUtils-CTbaohPi.js";import"./useEffectiveDataKey-CzoCNsW1.js";import"./CartesianAxis-982ujUMh.js";import"./tags-1ets24TJ.js";import"./getTicks-DywpXqrP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B16iIWTH.js";import"./Rectangle-DE7_fkHa.js";import"./util-Dxo8gN5i.js";import"./Sector-DLfYXsgN.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
