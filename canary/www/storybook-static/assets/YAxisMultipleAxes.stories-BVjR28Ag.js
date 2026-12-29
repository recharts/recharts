import{R as t}from"./iframe-BaRx6ZwK.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-ZMR7EMsE.js";import{R as l}from"./zIndexSlice-BN87_-2t.js";import{C as x}from"./ComposedChart-DonGi1Je.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BRNkLSGs.js";import{L as a}from"./Line-A3If_sXp.js";import{X as c}from"./XAxis-mI0sj2og.js";import{T as g}from"./Tooltip-B_vvAUnd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./Label-dNitBKq2.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CJ9WkdAr.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-BDZzFUFe.js";import"./index-xzMTSm_G.js";import"./axisSelectors-DyIylT0q.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./Layer-bSMHThbB.js";import"./types-BnsDMhmR.js";import"./getTicks-Bn41qLfT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-D_TIVfdx.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BFN6GuGX.js";import"./Rectangle-B3i4Y1I9.js";import"./useAnimationId-DIS18GUB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BHVC7TUR.js";import"./tooltipContext-CeqFnX09.js";import"./ErrorBarContext-Cja4CLCq.js";import"./activeRowSelectors-D9cAnaaS.js";import"./activeStyles-DFN_lzsr.js";import"./SetGraphicalItem-wfbPTRER.js";import"./getZIndexFromUnknown-CD-4HeXi.js";import"./useEffectiveDataKey-CyObeTNQ.js";import"./Curve-CuBHxpnV.js";import"./step-EC3vJNue.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dark_1FK.js";import"./Dot-_86Ewb5u.js";import"./Symbols-CI-Zi1gx.js";import"./symbol-pAyW8xjT.js";import"./useIsDotOffScreen-P8HQuxNt.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-1VhRyJMh.js";import"./Sector-JI1IEvEI.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
