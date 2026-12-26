import{R as t}from"./iframe-BLshPbUe.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D_wW-N1d.js";import{R as l}from"./zIndexSlice-DBHjarMw.js";import{C as x}from"./ComposedChart-B2MPJo8i.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DHjuvKY1.js";import{L as a}from"./Line-DMfY8zVr.js";import{X as c}from"./XAxis-UEiETIgz.js";import{T as g}from"./Tooltip-DOy7ABHY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUxpMbBo.js";import"./get-DkFe6FfX.js";import"./Label-BX_3bX4M.js";import"./Text-BEhXQO_G.js";import"./ZIndexLayer-BzIiOppS.js";import"./index-DAHkcMbD.js";import"./index-7kK9BJ-G.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DG7qWJhz.js";import"./redux-toolkit.esm-BlE1bh-7.js";import"./axisSelectors-Bw8Rxqew.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-7FgrTZOG.js";import"./tags-1ets24TJ.js";import"./Layer-DEH8wEnT.js";import"./types-BdDtt8Do.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dk2yr3c4.js";import"./index-CB2lyroi.js";import"./index-BmVAm137.js";import"./RechartsWrapper-VGui9LlZ.js";import"./index-CVOaKp7R.js";import"./fillDefinitions-BXs9Z_mN.js";import"./CartesianChart-Bcotk8SQ.js";import"./chartDataContext-j8ZlabqU.js";import"./CategoricalChart-yDMIRz-F.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DdGT_MXF.js";import"./Rectangle-C87siYCy.js";import"./useAnimationId-rLmIECDz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DJPa055z.js";import"./tooltipContext-DDL9HOXS.js";import"./ErrorBarContext-YDAidhSF.js";import"./activeRowSelectors-CAkRZgN2.js";import"./activeStyles-R96R_Efz.js";import"./SetGraphicalItem-DvWpzov6.js";import"./getZIndexFromUnknown-Bx3SJTrR.js";import"./useEffectiveDataKey-J8un6go4.js";import"./zoomAnimationRegistry-BIesrxGp.js";import"./Curve-C75BX6TU.js";import"./step-DMsjK38h.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dll_zI2A.js";import"./Dot-BF7i82of.js";import"./Symbols-BMCAUsH5.js";import"./symbol-BUQhU5n2.js";import"./useIsDotOffScreen-COr-prAn.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BCAZ-HaL.js";import"./Sector-B8tJeD9z.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
