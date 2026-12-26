import{R as t}from"./iframe-B5PIMhaO.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BEMLsYag.js";import{R as l}from"./zIndexSlice-DG3QQYQ_.js";import{C as x}from"./ComposedChart-CWtZ5fuG.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C3J0eZ4U.js";import{L as a}from"./Line-C9rdRU9l.js";import{X as c}from"./XAxis-BIuK5US-.js";import{T as g}from"./Tooltip-DvbZkp0X.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvRQ5GC2.js";import"./get-DkFe6FfX.js";import"./Label-Bm1FeSNs.js";import"./Text-wqU9-XbC.js";import"./ZIndexLayer-CdIHwnAB.js";import"./index-CluwFTu_.js";import"./index-D9TBnxl1.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BWZ6fjbP.js";import"./redux-toolkit.esm-DS0RrPre.js";import"./zoomAnimationRegistry-krozGg96.js";import"./renderedTicksSlice-cb_Ll5co.js";import"./index-fSG8WKK1.js";import"./index-D836eFXJ.js";import"./axisSelectors-DozcqWHe.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-oBNZ1iS_.js";import"./tags-1ets24TJ.js";import"./Layer-Dknfundc.js";import"./types-DqPeCamK.js";import"./getTicks-CbDZQY7T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BRUF3hpR.js";import"./index-Bal3-ZBs.js";import"./fillDefinitions-CY2ZwvAT.js";import"./CartesianChart-DLnkWsKM.js";import"./chartDataContext-BoV20NFA.js";import"./CategoricalChart-CGjmywrO.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D58zXSBU.js";import"./Rectangle-CP0-9zFo.js";import"./useAnimationId-ZKpYxT6V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bs8b6uGf.js";import"./tooltipContext-BijX9Ayl.js";import"./ErrorBarContext-Cx_lfvtT.js";import"./activeRowSelectors-CAd1bYVD.js";import"./activeStyles-DuFeQuBE.js";import"./SetGraphicalItem-BCQO-gqK.js";import"./getZIndexFromUnknown-C5YKyLiF.js";import"./useEffectiveDataKey-qinnSO25.js";import"./Curve-Cxdrmgji.js";import"./step-D7sij32V.js";import"./path-BBMZd4YL.js";import"./ActivePoints-YqdHkuxm.js";import"./Dot-qB1pTEEq.js";import"./Symbols-CYtRCA8H.js";import"./symbol-DdX7htoy.js";import"./useIsDotOffScreen-CNxrPdT1.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dbw0dCPE.js";import"./Sector-DGEaZHOA.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
