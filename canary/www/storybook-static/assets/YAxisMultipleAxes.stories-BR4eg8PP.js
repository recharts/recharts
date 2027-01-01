import{R as t}from"./iframe-BHLxsErv.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D-hbpE9o.js";import{R as l}from"./zIndexSlice-DuDl7J_K.js";import{C as x}from"./ComposedChart-Bf1UyQri.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BKZhpdep.js";import{L as a}from"./Line-DEnfD6qd.js";import{X as c}from"./XAxis-DEjSL58n.js";import{T as g}from"./Tooltip-CbYdB4Ls.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./Label-B_JJDc6x.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BVg74C6H.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-C---9BIn.js";import"./index-BdlNd7s7.js";import"./axisSelectors-C11jLlUn.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D8nBq3x0.js";import"./tags-1ets24TJ.js";import"./Layer-hnLUSUm6.js";import"./types-CkIphJwW.js";import"./getTicks-D_KEvp6M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DCysvE-S.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-sfY_t1NW.js";import"./Rectangle-KHE_tjWQ.js";import"./useAnimationId-aE4OO7Af.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CaHnkh7P.js";import"./tooltipContext-VA6aVkwh.js";import"./ErrorBarContext-C-RldK80.js";import"./activeRowSelectors-4IyBIg4D.js";import"./activeStyles-KUjTZ6J0.js";import"./SetGraphicalItem-Ct-_mR2V.js";import"./getZIndexFromUnknown-BzZniv31.js";import"./useEffectiveDataKey-6EC-OI0a.js";import"./combineBarPosition-DFPnuR2m.js";import"./Curve-CEuyBIoi.js";import"./step-C4csAETq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CPHZ-MO1.js";import"./Dot-BS0umqqY.js";import"./Symbols-DvZe4G0d.js";import"./symbol-DNw_H4SP.js";import"./useIsDotOffScreen-X0gmG9Ya.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CD6vcxBw.js";import"./Sector-a4p62QOp.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
