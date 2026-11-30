import{r as i,R as e}from"./iframe-GYZAJCjy.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-R5XEEaVJ.js";import{R as C}from"./zIndexSlice-DDeEH65x.js";import{L as s}from"./Line-DpMTyd3F.js";import{X as p}from"./XAxis-BOeaPG5t.js";import{T as c}from"./Tooltip-BT4Op-yU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D6F-pKT3.js";import"./resolveDefaultProps-Da3htUaD.js";import"./get-CjriyByo.js";import"./axisSelectors-CjIMkMgf.js";import"./redux-toolkit.esm-CaqhMuK-.js";import"./index-DcFHrK4-.js";import"./index-B5d7QCZw.js";import"./polarAxisSelectors-DCuEXnVn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DzZrch9d.js";import"./index-z_xvl1ou.js";import"./index-BaTDhg2E.js";import"./renderedTicksSlice-D2Ai9ffz.js";import"./index-DMqPkb5S.js";import"./fillDefinitions-DwyPz51y.js";import"./CartesianChart-DEqAeNQg.js";import"./chartDataContext-Do1ABkEB.js";import"./CategoricalChart-C-IKlHWP.js";import"./getRadiusAndStrokeWidthFromDot-x4QCVNb9.js";import"./Layer-CsDDUWYp.js";import"./Curve-CF-e25er.js";import"./types-YCGbzonA.js";import"./step-BrY0Rjuk.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CsZidin6.js";import"./Label-BAOm-EDk.js";import"./Text-B2wC1jWO.js";import"./ZIndexLayer-wLN2oukr.js";import"./ActivePoints-CC8sfNG-.js";import"./Dot-BmlUX1Vw.js";import"./activeStyles-33gwe_Z5.js";import"./useAnimationId-qa-11czf.js";import"./Symbols-vDOtDcIa.js";import"./symbol-DvcWT2rS.js";import"./ErrorBarContext-xjGj-KaR.js";import"./SetGraphicalItem-BPI2-Sl3.js";import"./ActiveShapeUtils-fJ-BFUfC.js";import"./useEffectiveDataKey-C0aDgsIF.js";import"./CartesianAxis-nKuXAsUs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-Bwax-elH.js";import"./uniqBy-8elFJYRH.js";import"./iteratee-BQa7-7xu.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BhpovF18.js";import"./Rectangle-OOExaagw.js";import"./util-Dxo8gN5i.js";import"./Sector-36nYvp1v.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
