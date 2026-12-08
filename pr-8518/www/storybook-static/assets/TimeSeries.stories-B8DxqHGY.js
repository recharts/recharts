import{R as e}from"./iframe-E2wcIDtR.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BACCkBRE.js";import{R as h}from"./zIndexSlice-BbCuaMJ2.js";import{C as g}from"./ComposedChart-bDawSOkp.js";import{L as x}from"./Line-DXB_uvLx.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DBTdbjfD.js";import{T as V}from"./Tooltip-DActK4Px.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQWiHgeL.js";import"./get-cmkoey9f.js";import"./CartesianAxis-opLehof3.js";import"./Layer-C0YkVr4L.js";import"./Text-B5hhXUlk.js";import"./ZIndexLayer-DiT_7wTz.js";import"./index-DFaZdhyt.js";import"./index-hXWgREqP.js";import"./Label-CrkP2NEu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CLKv90AN.js";import"./redux-toolkit.esm-JYS2LPTP.js";import"./types-CNtmp2K0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C9iZYB8o.js";import"./index-BtXmyFse.js";import"./index-BqyOvZtk.js";import"./axisSelectors-1_VXAR5r.js";import"./RechartsWrapper-Bqaff60J.js";import"./index-NlhXn3Cm.js";import"./fillDefinitions-Cxe_LDcY.js";import"./CartesianChart-CG6C3Nm0.js";import"./chartDataContext-CZj1s5cg.js";import"./CategoricalChart-CzY63iWh.js";import"./getRadiusAndStrokeWidthFromDot-CBZZA28J.js";import"./Curve-BO6ohFie.js";import"./step-DXBlY-sp.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CMbPFI3N.js";import"./useAnimationId-MJu2JxDZ.js";import"./dataEntryStyles-SUklJBkP.js";import"./ActivePoints-B3JxMZDK.js";import"./Dot-sEMW3_UL.js";import"./activeStyles-VIZpZPiM.js";import"./Symbols-BSa62ojo.js";import"./symbol-9xdGTtdD.js";import"./ErrorBarContext-CFM-pUjM.js";import"./SetGraphicalItem-DSZwGaxw.js";import"./ActiveShapeUtils-Cv1y-IwC.js";import"./useEffectiveDataKey-CMKfSmKy.js";import"./getUniqPayload-RgFq3-Au.js";import"./uniqBy-BQ6R7vPR.js";import"./iteratee-CNpaHrQ4.js";import"./isArguments-_9Z2AqP1.js";import"./Cross-2lZEe9ip.js";import"./Rectangle-D564Dzhv.js";import"./util-Dxo8gN5i.js";import"./Sector-Cdb82rh7.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
