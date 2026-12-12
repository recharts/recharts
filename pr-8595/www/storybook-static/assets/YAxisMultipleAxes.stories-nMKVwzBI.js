import{R as t}from"./iframe-270o8fRF.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C_g3Bt-s.js";import{R as l}from"./zIndexSlice-8CmFnx-v.js";import{C as x}from"./ComposedChart-Kx7WYrZw.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BJTpOhmk.js";import{L as a}from"./Line-CI13aGSE.js";import{X as c}from"./XAxis-DJFDqFXl.js";import{T as g}from"./Tooltip-DPGZnDqG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjLv_mo_.js";import"./get-DkFe6FfX.js";import"./Label-DOzauIyW.js";import"./Text-DPdZ8_YB.js";import"./ZIndexLayer-BgdQOZcl.js";import"./index-Cg4DUcLA.js";import"./index-DMBuWWFU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BOeLI5I6.js";import"./redux-toolkit.esm-C_Za_naH.js";import"./axisSelectors-BHb8LXr8.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D43J3HTu.js";import"./tags-1ets24TJ.js";import"./Layer-WXMbdtW-.js";import"./types-DLlGyLV-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_BJymPs.js";import"./index-DZg1f8yJ.js";import"./index-BIWZ481s.js";import"./RechartsWrapper-BDP0j2r9.js";import"./index-EjjQEn7K.js";import"./fillDefinitions-eQ9outAy.js";import"./CartesianChart-COOEt3_X.js";import"./chartDataContext-CENL9rBJ.js";import"./CategoricalChart-BN00J4LX.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-dMse4r3n.js";import"./Rectangle-BhyhM9g7.js";import"./useAnimationId-D-_tUqe3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iMnBXZ_G.js";import"./tooltipContext-dBrEwP2v.js";import"./ErrorBarContext-B37ddQSZ.js";import"./activeStyles-DczMtoVN.js";import"./SetGraphicalItem-Cjw1vAFu.js";import"./getZIndexFromUnknown-C6rNw-XT.js";import"./useEffectiveDataKey-Buclxaca.js";import"./getRadiusAndStrokeWidthFromDot-DZ_eFgeD.js";import"./Curve-D1aCEeY5.js";import"./step-ZL33dU4W.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B7RhNNEd.js";import"./Dot-DpvaiEt1.js";import"./Symbols-BZQVX96D.js";import"./symbol-BKW1wqsQ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-tb7cJoHF.js";import"./Sector-BD9iERIM.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
