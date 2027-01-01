import{R as t}from"./iframe-BJZhRsyv.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CxMrTe1N.js";import{R as l}from"./zIndexSlice-C36yjPLH.js";import{C as x}from"./ComposedChart-CUFnkTcr.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BbFB8jmp.js";import{L as a}from"./Line-LTOAQ_GH.js";import{X as c}from"./XAxis-Ci-fO--U.js";import{T as g}from"./Tooltip-BfcjIyoM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdQysUw-.js";import"./get-DkFe6FfX.js";import"./Label-CrIJNSNW.js";import"./Text-BxdeqI6U.js";import"./ZIndexLayer-CkUF7nW3.js";import"./index-B2VYQxGA.js";import"./index-DUgek9zJ.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-D0uYmcel.js";import"./redux-toolkit.esm-CVlviJTJ.js";import"./zoomAnimationRegistry-a6o5zbrv.js";import"./renderedTicksSlice-D-CVZSFd.js";import"./index-D_rHVzk7.js";import"./index-CmWgBNAu.js";import"./axisSelectors-CJ9ekwVw.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-b49qkUUs.js";import"./tags-1ets24TJ.js";import"./Layer-CjPbiK0t.js";import"./types-DsUcbWsm.js";import"./getTicks-Bw0pKRoe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BfO54eN0.js";import"./index-CS5MT2bH.js";import"./fillDefinitions-Bd9iCntV.js";import"./CartesianChart-BjBr9hQD.js";import"./chartDataContext-DMvCyWgw.js";import"./CategoricalChart-DahoFsJL.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B7murptv.js";import"./Rectangle-BpvwCxkC.js";import"./useAnimationId-CY4FKmMP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CD0ahvdE.js";import"./tooltipContext-BPamgSxP.js";import"./ErrorBarContext-D9KKlgpL.js";import"./activeRowSelectors-L3eBvkxE.js";import"./activeStyles-CXQDFgPL.js";import"./SetGraphicalItem-B4qtj8f1.js";import"./getZIndexFromUnknown-DzzLs-ib.js";import"./useEffectiveDataKey-B0AzYyqH.js";import"./combineBarPosition-Bu38G4h2.js";import"./Curve-BBOoFadH.js";import"./step-6TQ9rSno.js";import"./path-BBMZd4YL.js";import"./ActivePoints-E5iKfVPa.js";import"./Dot-wYYtqTU_.js";import"./Symbols-Bdt7pA3g.js";import"./symbol-vRnFI3FC.js";import"./useIsDotOffScreen-CtsanVZj.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-OgSEMIkX.js";import"./Sector-DFG79Lm-.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
